const express = require('express');
const router  = express.Router();
const { getPool } = require('../db');
const sql = require('mssql');

// Normalize a tire size string for fuzzy matching
function normalizeSize(s) {
  if (!s) return '';
  return s.toLowerCase()
    .replace(/\s+/g, '')
    .replace('r-', 'r')
    .replace(' r', 'r');
}

function normalizeDesign(d) {
  if (!d) return '';
  return d.toLowerCase().trim().replace(/\s+/g, ' ');
}

// ── GET /api/dealer-price-lists ─────────────────────────────────────────────
// List all price lists for the org (no items, just headers)
router.get('/', async (req, res) => {
  try {
    const orgId = Number(req.headers['x-org-id']) || 1;
    const pool  = await getPool();

    const result = await pool.request()
      .input('org_id', sql.Int, orgId)
      .query(`
        SELECT
          dpl.id,
          dpl.name,
          dpl.effective_date,
          dpl.supplier_name,
          dpl.is_active,
          dpl.notes,
          dpl.created_at,
          (SELECT COUNT(*) FROM dealer_price_list_items WHERE price_list_id = dpl.id) AS item_count
        FROM dealer_price_lists dpl
        WHERE dpl.organization_id = @org_id
        ORDER BY dpl.is_active DESC, dpl.effective_date DESC, dpl.created_at DESC
      `);

    res.json(result.recordset);
  } catch (err) {
    console.error('[dealer-price-lists GET /]', err.message);
    res.status(500).json({ error: 'Failed to fetch price lists' });
  }
});

// ── GET /api/dealer-price-lists/lookup ──────────────────────────────────────
// Look up price for a specific size+design from the active price list
router.get('/lookup', async (req, res) => {
  try {
    const orgId  = Number(req.headers['x-org-id']) || 1;
    const { size, design } = req.query;
    if (!size) return res.json([]);

    const pool = await getPool();

    // Get all items from the active price list for this org
    const result = await pool.request()
      .input('org_id', sql.Int, orgId)
      .query(`
        SELECT i.*
        FROM dealer_price_list_items i
        INNER JOIN dealer_price_lists l ON l.id = i.price_list_id
        WHERE l.organization_id = @org_id AND l.is_active = 1
      `);

    const normSize   = normalizeSize(size);
    const normDesign = design ? normalizeDesign(design) : null;

    const matches = result.recordset.filter(item => {
      const sizeMatch = normalizeSize(item.size) === normSize;
      if (!sizeMatch) return false;
      if (!normDesign) return true;
      return normalizeDesign(item.design) === normDesign;
    });

    // If no exact design match, return all size matches
    if (matches.length === 0 && normDesign) {
      const sizeOnly = result.recordset.filter(item =>
        normalizeSize(item.size) === normSize
      );
      return res.json(sizeOnly);
    }

    res.json(matches);
  } catch (err) {
    console.error('[dealer-price-lists GET /lookup]', err.message);
    res.status(500).json({ error: 'Lookup failed' });
  }
});

// ── GET /api/dealer-price-lists/:id ─────────────────────────────────────────
// Get a single price list with all its items
router.get('/:id', async (req, res) => {
  try {
    const orgId = Number(req.headers['x-org-id']) || 1;
    const id    = Number(req.params.id);
    const pool  = await getPool();

    const listRes = await pool.request()
      .input('id',     sql.Int, id)
      .input('org_id', sql.Int, orgId)
      .query(`
        SELECT * FROM dealer_price_lists
        WHERE id = @id AND organization_id = @org_id
      `);

    if (!listRes.recordset.length) return res.status(404).json({ error: 'Not found' });

    const itemsRes = await pool.request()
      .input('list_id', sql.Int, id)
      .query(`
        SELECT * FROM dealer_price_list_items
        WHERE price_list_id = @list_id
        ORDER BY category, size, design, ply_rating
      `);

    res.json({ ...listRes.recordset[0], items: itemsRes.recordset });
  } catch (err) {
    console.error('[dealer-price-lists GET /:id]', err.message);
    res.status(500).json({ error: 'Failed to fetch price list' });
  }
});

// ── POST /api/dealer-price-lists ────────────────────────────────────────────
// Create a new price list (header only; items added separately)
router.post('/', async (req, res) => {
  try {
    const orgId  = Number(req.headers['x-org-id']) || 1;
    const userId = req.user?.id || null;
    const { name, effective_date, supplier_name, notes, items = [] } = req.body;

    if (!name?.trim()) return res.status(400).json({ error: 'Name is required' });

    const pool = await getPool();

    const listRes = await pool.request()
      .input('org_id',    sql.Int,      orgId)
      .input('name',      sql.NVarChar, name.trim())
      .input('date',      sql.Date,     effective_date ? new Date(effective_date) : null)
      .input('supplier',  sql.NVarChar, supplier_name?.trim() || null)
      .input('notes',     sql.NVarChar, notes?.trim() || null)
      .input('created_by',sql.Int,      userId)
      .query(`
        INSERT INTO dealer_price_lists
          (organization_id, name, effective_date, supplier_name, is_active, notes, created_by)
        OUTPUT INSERTED.id
        VALUES (@org_id, @name, @date, @supplier, 0, @notes, @created_by)
      `);

    const listId = listRes.recordset[0].id;

    // Insert items if provided
    for (const item of items) {
      await _insertItem(pool, listId, item);
    }

    res.status(201).json({ id: listId, items_added: items.length });
  } catch (err) {
    console.error('[dealer-price-lists POST /]', err.message);
    res.status(500).json({ error: 'Failed to create price list' });
  }
});

// ── PUT /api/dealer-price-lists/:id ─────────────────────────────────────────
// Update price list metadata
router.put('/:id', async (req, res) => {
  try {
    const orgId = Number(req.headers['x-org-id']) || 1;
    const id    = Number(req.params.id);
    const { name, effective_date, supplier_name, notes } = req.body;

    const pool = await getPool();
    await pool.request()
      .input('id',       sql.Int,      id)
      .input('org_id',   sql.Int,      orgId)
      .input('name',     sql.NVarChar, name?.trim())
      .input('date',     sql.Date,     effective_date ? new Date(effective_date) : null)
      .input('supplier', sql.NVarChar, supplier_name?.trim() || null)
      .input('notes',    sql.NVarChar, notes?.trim() || null)
      .query(`
        UPDATE dealer_price_lists
        SET name = @name, effective_date = @date, supplier_name = @supplier, notes = @notes
        WHERE id = @id AND organization_id = @org_id
      `);

    res.json({ success: true });
  } catch (err) {
    console.error('[dealer-price-lists PUT /:id]', err.message);
    res.status(500).json({ error: 'Failed to update price list' });
  }
});

// ── DELETE /api/dealer-price-lists/:id ──────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const orgId = Number(req.headers['x-org-id']) || 1;
    const id    = Number(req.params.id);
    const pool  = await getPool();

    // Check it belongs to this org
    const check = await pool.request()
      .input('id',     sql.Int, id)
      .input('org_id', sql.Int, orgId)
      .query(`SELECT id, is_active FROM dealer_price_lists WHERE id = @id AND organization_id = @org_id`);

    if (!check.recordset.length) return res.status(404).json({ error: 'Not found' });
    if (check.recordset[0].is_active) return res.status(400).json({ error: 'Cannot delete the active price list. Set another list as active first.' });

    await pool.request()
      .input('id', sql.Int, id)
      .query(`DELETE FROM dealer_price_lists WHERE id = @id`);

    res.json({ success: true });
  } catch (err) {
    console.error('[dealer-price-lists DELETE /:id]', err.message);
    res.status(500).json({ error: 'Failed to delete price list' });
  }
});

// ── POST /api/dealer-price-lists/:id/activate ───────────────────────────────
// Set this price list as the active one (deactivates all others for this org)
router.post('/:id/activate', async (req, res) => {
  try {
    const orgId = Number(req.headers['x-org-id']) || 1;
    const id    = Number(req.params.id);
    const pool  = await getPool();

    const check = await pool.request()
      .input('id',     sql.Int, id)
      .input('org_id', sql.Int, orgId)
      .query(`SELECT id FROM dealer_price_lists WHERE id = @id AND organization_id = @org_id`);

    if (!check.recordset.length) return res.status(404).json({ error: 'Not found' });

    // Deactivate all, then activate the selected one
    await pool.request()
      .input('org_id', sql.Int, orgId)
      .query(`UPDATE dealer_price_lists SET is_active = 0 WHERE organization_id = @org_id`);

    await pool.request()
      .input('id', sql.Int, id)
      .query(`UPDATE dealer_price_lists SET is_active = 1 WHERE id = @id`);

    res.json({ success: true });
  } catch (err) {
    console.error('[dealer-price-lists POST /:id/activate]', err.message);
    res.status(500).json({ error: 'Failed to activate price list' });
  }
});

// ── POST /api/dealer-price-lists/:id/apply-to-inventory ─────────────────────
// Bulk-update inventory cost_price & sale_price from this price list
router.post('/:id/apply-to-inventory', async (req, res) => {
  try {
    const orgId    = Number(req.headers['x-org-id']) || 1;
    const branchId = Number(req.headers['x-branch-id']) || 1;
    const id       = Number(req.params.id);
    const pool     = await getPool();

    // Verify ownership
    const listCheck = await pool.request()
      .input('id',     sql.Int, id)
      .input('org_id', sql.Int, orgId)
      .query(`SELECT id FROM dealer_price_lists WHERE id = @id AND organization_id = @org_id`);
    if (!listCheck.recordset.length) return res.status(404).json({ error: 'Not found' });

    // Get all price list items
    const itemsRes = await pool.request()
      .input('list_id', sql.Int, id)
      .query(`SELECT * FROM dealer_price_list_items WHERE price_list_id = @list_id`);

    // Get all tires for this org/branch
    const tiresRes = await pool.request()
      .input('org_id',    sql.Int, orgId)
      .input('branch_id', sql.Int, branchId)
      .query(`SELECT id, model, size, cost_price, sale_price FROM tires WHERE organization_id = @org_id AND branch_id = @branch_id`);

    let updated = 0;
    let skipped = 0;

    for (const tire of tiresRes.recordset) {
      const normTireSize   = normalizeSize(tire.size);
      const normTireDesign = normalizeDesign(tire.model);

      // Try exact size + design match first
      let match = itemsRes.recordset.find(item =>
        normalizeSize(item.size) === normTireSize &&
        normalizeDesign(item.design) === normTireDesign
      );

      // Fall back to size-only match if there's only one result for that size
      if (!match) {
        const sizeMatches = itemsRes.recordset.filter(item =>
          normalizeSize(item.size) === normTireSize
        );
        if (sizeMatches.length === 1) match = sizeMatches[0];
      }

      if (match) {
        await pool.request()
          .input('id',         sql.Int,          tire.id)
          .input('cost_price', sql.Decimal(18,2), Number(match.tyre_ex_factory))
          .input('sale_price', sql.Decimal(18,2), Number(match.set_total))
          .query(`UPDATE tires SET cost_price = @cost_price, sale_price = @sale_price WHERE id = @id`);
        updated++;
      } else {
        skipped++;
      }
    }

    res.json({
      updated,
      skipped,
      total: tiresRes.recordset.length,
      message: `Updated ${updated} of ${tiresRes.recordset.length} inventory items.`,
    });
  } catch (err) {
    console.error('[dealer-price-lists POST /:id/apply-to-inventory]', err.message);
    res.status(500).json({ error: 'Failed to apply prices' });
  }
});

// ── POST /api/dealer-price-lists/:id/items ──────────────────────────────────
// Add items to an existing price list (used by import and manual add)
router.post('/:id/items', async (req, res) => {
  try {
    const orgId = Number(req.headers['x-org-id']) || 1;
    const id    = Number(req.params.id);
    const pool  = await getPool();

    const check = await pool.request()
      .input('id',     sql.Int, id)
      .input('org_id', sql.Int, orgId)
      .query(`SELECT id FROM dealer_price_lists WHERE id = @id AND organization_id = @org_id`);
    if (!check.recordset.length) return res.status(404).json({ error: 'Not found' });

    const { items = [], replace = false } = req.body;
    if (!Array.isArray(items) || items.length === 0)
      return res.status(400).json({ error: 'No items provided' });

    if (replace) {
      await pool.request()
        .input('list_id', sql.Int, id)
        .query(`DELETE FROM dealer_price_list_items WHERE price_list_id = @list_id`);
    }

    let added = 0;
    const errors = [];

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item.size?.trim() || !item.design?.trim() || !item.set_total) {
        errors.push({ row: i + 1, error: 'size, design, and set_total are required' });
        continue;
      }
      try {
        await _insertItem(pool, id, item);
        added++;
      } catch (e) {
        errors.push({ row: i + 1, error: e.message });
      }
    }

    res.json({ added, errors });
  } catch (err) {
    console.error('[dealer-price-lists POST /:id/items]', err.message);
    res.status(500).json({ error: 'Failed to add items' });
  }
});

// ── DELETE /api/dealer-price-lists/:id/items/:itemId ────────────────────────
router.delete('/:id/items/:itemId', async (req, res) => {
  try {
    const orgId  = Number(req.headers['x-org-id']) || 1;
    const id     = Number(req.params.id);
    const itemId = Number(req.params.itemId);
    const pool   = await getPool();

    const check = await pool.request()
      .input('id',     sql.Int, id)
      .input('org_id', sql.Int, orgId)
      .query(`SELECT id FROM dealer_price_lists WHERE id = @id AND organization_id = @org_id`);
    if (!check.recordset.length) return res.status(404).json({ error: 'Not found' });

    await pool.request()
      .input('item_id', sql.Int, itemId)
      .input('list_id', sql.Int, id)
      .query(`DELETE FROM dealer_price_list_items WHERE id = @item_id AND price_list_id = @list_id`);

    res.json({ success: true });
  } catch (err) {
    console.error('[dealer-price-lists DELETE /:id/items/:itemId]', err.message);
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

// ── Helper ───────────────────────────────────────────────────────────────────
async function _insertItem(pool, listId, item) {
  await pool.request()
    .input('list_id',    sql.Int,          listId)
    .input('category',   sql.NVarChar,     item.category?.trim() || null)
    .input('size',       sql.NVarChar,     item.size?.trim())
    .input('design',     sql.NVarChar,     item.design?.trim())
    .input('ply',        sql.Int,          item.ply_rating || item.ply || null)
    .input('tyre_ex',    sql.Decimal(18,2),item.tyre_ex_factory || item.tyre_ex || null)
    .input('tyre_gst',   sql.Decimal(18,2),item.tyre_gst || null)
    .input('tyre_total', sql.Decimal(18,2),item.tyre_total || null)
    .input('tube_ex',    sql.Decimal(18,2),item.tube_ex_factory || item.tube_ex || null)
    .input('tube_gst',   sql.Decimal(18,2),item.tube_gst || null)
    .input('tube_total', sql.Decimal(18,2),item.tube_total || null)
    .input('flap_ex',    sql.Decimal(18,2),item.flap_ex_factory || item.flap_ex || null)
    .input('flap_gst',   sql.Decimal(18,2),item.flap_gst || null)
    .input('flap_total', sql.Decimal(18,2),item.flap_total || null)
    .input('set_ex',     sql.Decimal(18,2),item.set_ex_factory || item.set_ex || null)
    .input('set_gst',    sql.Decimal(18,2),item.set_gst || null)
    .input('set_total',  sql.Decimal(18,2),item.set_total)
    .query(`
      INSERT INTO dealer_price_list_items
        (price_list_id, category, size, design, ply_rating,
         tyre_ex_factory, tyre_gst, tyre_total,
         tube_ex_factory, tube_gst, tube_total,
         flap_ex_factory, flap_gst, flap_total,
         set_ex_factory,  set_gst,  set_total)
      VALUES
        (@list_id, @category, @size, @design, @ply,
         @tyre_ex, @tyre_gst, @tyre_total,
         @tube_ex, @tube_gst, @tube_total,
         @flap_ex, @flap_gst, @flap_total,
         @set_ex,  @set_gst,  @set_total)
    `);
}

module.exports = router;
