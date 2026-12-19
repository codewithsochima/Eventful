
/**
 * @swagger
 * /api/analytics/creator:
 *   get:
 *     tags:
 *       - Analytics
 *     summary: Get creator analytics
 *     description: Retrieves the authenticated creator's event statistics, ticket sales, verified attendees, revenue and payment details.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Creator analytics retrieved successfully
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
 *                 overview:
 *                   type: object
 *                   properties:
 *                     totalEvents:
 *                       type: integer
 *                       example: 3
 *                     totalTicketsPurchased:
 *                       type: integer
 *                       example: 120
 *                     totalAttendees:
 *                       type: integer
 *                       example: 95
 *                     totalRevenueNaira:
 *                       type: number
 *                       example: 240000
 *                     currency:
 *                       type: string
 *                       example: NGN
 *                 events:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       eventId:
 *                         type: string
 *                       title:
 *                         type: string
 *                       status:
 *                         type: string
 *                       ticketsPurchased:
 *                         type: integer
 *                       attendeesVerified:
 *                         type: integer
 *                       revenueNaira:
 *                         type: number
 *                 paymentDetails:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       ticketId:
 *                         type: string
 *                       event:
 *                         type: string
 *                       amountKobo:
 *                         type: number
 *                       amountNaira:
 *                         type: number
 *                       currency:
 *                         type: string
 *                       paymentReference:
 *                         type: string
 *                       paymentStatus:
 *                         type: string
 *                       purchasedAt:
 *                         type: string
 *                         format: date-time
 *                       verifiedAt:
 *                         type: string
 *                         format: date-time
 *                         nullable: true
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Creator role required
 *       500:
 *         description: Analytics retrieval failed
 */
