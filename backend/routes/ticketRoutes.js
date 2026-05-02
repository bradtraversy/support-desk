const express = require('express')
const router = express.Router()
const {
  getTickets,
  getTicketStats,
  getTicket,
  createTicket,
  deleteTicket,
  updateTicket,
} = require('../controllers/ticketController')

const { protect } = require('../middleware/authMiddleware')

router.route('/').get(protect, getTickets).post(protect, createTicket)
router.route('/stats').get(protect, getTicketStats)

const noteRouter = require('./noteRoutes')
router.use('/:ticketId/notes', noteRouter)

router
  .route('/:id')
  .get(protect, getTicket)
  .delete(protect, deleteTicket)
  .put(protect, updateTicket)

module.exports = router
