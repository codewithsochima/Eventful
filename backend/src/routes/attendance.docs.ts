
/**
 * @swagger
 * /api/attendance/verify:
 *   post:
 *     tags:
 *       - Attendance
 *     summary: Verify a ticket and grant event entry
 *     description: Allows an authenticated creator to verify a ticket belonging to their event. Only confirmed, unused tickets are accepted. A successfully verified ticket is marked as used.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - eventId
 *               - ticketCode
 *             properties:
 *               eventId:
 *                 type: string
 *                 example: 6b25b832fbd22f9b414c058b
 *               ticketCode:
 *                 type: string
 *                 example: 6efc904c-35d2-42a6-af0b-e891bfcd4e8b
 *     responses:
 *       200:
 *         description: Ticket verified successfully. Entry granted.
 *       400:
 *         description: Invalid event ID, missing ticket code, unpublished event, or unconfirmed ticket
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Creator role required
 *       404:
 *         description: Event not found, ticket invalid, or ticket does not belong to this event
 *       409:
 *         description: Ticket has already been used
 *       500:
 *         description: Ticket verification failed
 */
