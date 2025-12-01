const express = require('express');
const router = express.Router();
const supabase = require('../services/supabase');
const verifyToken = require('../middleware/auth');

// Apply auth middleware to all routes
router.use(verifyToken);

/**
 * GET /api/todos
 * Ambil semua todo milik user yang sedang login
 */
router.get('/', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .eq('user_id', req.userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    console.error('Get todos error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch todos',
      message: error.message
    });
  }
});

/**
 * POST /api/todos
 * Buat todo baru
 */
router.post('/', async (req, res) => {
  try {
    const { title, description } = req.body;

    // Validasi input
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Title is required'
      });
    }

    const { data, error } = await supabase
      .from('todos')
      .insert([
        {
          user_id: req.userId,
          title: title.trim(),
          description: description || null,
          is_done: false
        }
      ])
      .select()
      .single();

    if (error) {
      throw error;
    }

    res.status(201).json({
      success: true,
      data: data,
      message: 'Todo created successfully'
    });
  } catch (error) {
    console.error('Create todo error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create todo',
      message: error.message
    });
  }
});

/**
 * GET /api/todos/:id
 * Ambil 1 todo berdasarkan id
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .eq('id', id)
      .eq('user_id', req.userId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({
          success: false,
          error: 'Todo not found'
        });
      }
      throw error;
    }

    res.status(200).json({
      success: true,
      data: data
    });
  } catch (error) {
    console.error('Get todo error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch todo',
      message: error.message
    });
  }
});

/**
 * PUT /api/todos/:id
 * Update todo
 */
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, is_done } = req.body;

    // Cek apakah todo exists dan milik user
    const { data: existingTodo, error: checkError } = await supabase
      .from('todos')
      .select('*')
      .eq('id', id)
      .eq('user_id', req.userId)
      .single();

    if (checkError || !existingTodo) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }

    // Prepare update data
    const updateData = {
      updated_at: new Date().toISOString()
    };

    if (title !== undefined) {
      if (title.trim() === '') {
        return res.status(400).json({
          success: false,
          error: 'Title cannot be empty'
        });
      }
      updateData.title = title.trim();
    }

    if (description !== undefined) {
      updateData.description = description;
    }

    if (is_done !== undefined) {
      updateData.is_done = is_done;
    }

    const { data, error } = await supabase
      .from('todos')
      .update(updateData)
      .eq('id', id)
      .eq('user_id', req.userId)
      .select()
      .single();

    if (error) {
      throw error;
    }

    res.status(200).json({
      success: true,
      data: data,
      message: 'Todo updated successfully'
    });
  } catch (error) {
    console.error('Update todo error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update todo',
      message: error.message
    });
  }
});

/**
 * DELETE /api/todos/:id
 * Hapus todo
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Cek apakah todo exists dan milik user
    const { data: existingTodo, error: checkError } = await supabase
      .from('todos')
      .select('*')
      .eq('id', id)
      .eq('user_id', req.userId)
      .single();

    if (checkError || !existingTodo) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }

    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', id)
      .eq('user_id', req.userId);

    if (error) {
      throw error;
    }

    res.status(200).json({
      success: true,
      message: 'Todo deleted successfully'
    });
  } catch (error) {
    console.error('Delete todo error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete todo',
      message: error.message
    });
  }
});

module.exports = router;
