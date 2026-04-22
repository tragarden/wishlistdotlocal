const express = require('express')
const path = require('path')
const { getAll, addItem, updateItem, deleteItem } = require('./database')

const app = express()
const PORT = process.env.PORT || 3002

app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))
const rateLimit = require('express-rate-limit')
app.use(rateLimit({ windowMs: 60000, max:100 }))

const VALID_CATEGORIES = ['Networking/Infrastructure','Display/Peripherals','Security/Cameras','Storage/Compute','Gaming/Entertainment','Security/Learning','DIY/Projects']
const VALID_PRIORITIES = ['High','Medium','Low']
const VALID_STATUSES = ['Wishlist','Watching','Purchased']
const VALID_RETAILERS = ['Amazon','MicroCenter','BestBuy','Newegg','Dell','UniFi Store','Other']

function validateItem(body) {
    const errors = []
    if (!body.name || typeof body.name !== 'string' || !body.name.trim()) errors.push('name is required')
    if (body.name && body.name.length > 200) errors.push('name must be 200 characters or less')
    if (body.notes && body.notes.length > 1000) errors.push('notes must be 1000 characters or less')
    if (body.url && body.url.length > 500) errors.push('url must be 500 characters or less')
    if (body.camel && body.camel.length > 500) errors.push('camel url must be 500 characters or less')
    if (body.category && !VALID_CATEGORIES.includes(body.category)) errors.push('invalid category')
    if (body.priority && !VALID_PRIORITIES.includes(body.priority)) errors.push('invalid priority')
    if (body.status && !VALID_STATUSES.includes(body.status)) errors.push('invalid status')
    if (body.retailer && !VALID_RETAILERS.includes(body.retailer)) errors.push('invalid retailer')
    if (body.price !== undefined && body.price !== null && isNaN(Number(body.price))) errors.push('price must be a number')
    return errors
}

app.get('/items', (req, res) => {
    try {
        res.json(getAll())
    } catch (err) {
        console.error('GET /items failed:', err)
        res.status(500).json({ error: 'Failed to retrieve items' })
    }
})

app.post('/items', (req, res) => {
    const errors = validateItem(req.body)
    if (errors.length) return res.status(400).json({ errors })
    try {
        const result = addItem(req.body)
        if (!result?.lastInsertRowid) throw new Error('Insert returned no row ID')
        res.status(201).json({ id: result.lastInsertRowid })
    } catch (err) {
        console.error('POST /items failed:', err)
        res.status(500).json({ error: 'Failed to add item' })
    }
})

app.put('/items/:id', (req, res) => {
    const errors = validateItem(req.body)
    if (errors.length) return res.status(400).json({ errors })
    try {
        updateItem(req.params.id, req.body)
        res.json({ success: true })
    } catch (err) {
        console.error(`PUT /items/${req.params.id} failed:`, err)
        res.status(500).json({ error: 'Failed to update item' })
    }
})

app.delete('/items/:id', (req, res) => {
    try {
        deleteItem(req.params.id)
        res.json({ success: true })
    } catch (err) {
        console.error(`DELETE /items/${req.params.id} failed:`, err)
        res.status(500).json({ error: 'Failed to delete item' })
    }
})

app.listen(PORT, () => {
    console.log(`Wishlist server running on port ${PORT}`)
})
