
/**
 * @swagger
 * /api/tickets/initialize/{eventId}:
 *   post:
 *     tags:
 *       - Tickets
 *     summary: Initialize ticket payment
 *     description: Starts a Paystack payment for an event. Only authenticated eventees can purchase tickets.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: eventId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB event ID
 *     responses:
 *       200:
 *         description: Payment initialized successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Payment initialized successfully
 *                 authorizationUrl:
 *                   type: string
 *                   example: https://checkout.paystack.com/example
 *                 accessCode:
 *                   type: string
 *                 reference:
 *                   type: string
 *       400:
 *         description: Invalid event ID or event tickets sold out
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Eventee role required
 *       404:
 *         description: Event or user account not found
 *       500:
 *         description: Payment initialization failed
 */

/**
 * @swagger
 * /api/tickets/my:
 *   get:
 *     tags:
 *       - Tickets
 *     summary: Get eventee ticket history
 *     description: Retrieves all tickets belonging to the authenticated eventee, including their event details.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Your tickets retrieved successfully
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Eventee role required
 *       500:
 *         description: Ticket history retrieval failed
 */

/**
 * @swagger
 * /api/tickets/verify/{reference}:
 *   get:
 *     tags:
 *       - Tickets
 *     summary: Verify ticket payment
 *     description: Verifies payment directly with Paystack. After successful verification, the backend confirms the ticket and generates its QR code.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: reference
 *         required: true
 *         schema:
 *           type: string
 *         description: Paystack payment reference returned during payment initialization
 *     responses:
 *       200:
 *         description: Payment verified and ticket confirmed successfully, or payment was already confirmed
 *       400:
 *         description: Invalid reference, unsuccessful payment, mismatched customer, used ticket, unavailable event, or sold-out event
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Eventee role required
 *       404:
 *         description: Ticket not found
 *       500:
 *         description: Payment verification failed
 */
