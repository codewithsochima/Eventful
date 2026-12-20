
/**
 * @swagger
 * /api/events:
 *   get:
 *     tags:
 *       - Events
 *     summary: Browse published events
 *     description: Retrieves published events that have not ended. Results may be served from Redis cache.
 *     responses:
 *       200:
 *         description: Events retrieved successfully
 *       500:
 *         description: Event retrieval failed
 */

/**
 * @swagger
 * /api/events:
 *   post:
 *     tags:
 *       - Events
 *     summary: Create an event
 *     description: Creates an event. Only authenticated creators can use this endpoint.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - venue
 *               - startDate
 *               - endDate
 *               - ticketPrice
 *               - totalTickets
 *             properties:
 *               title:
 *                 type: string
 *                 example: Tech Conference 2027
 *               description:
 *                 type: string
 *                 example: A technology and innovation conference.
 *               venue:
 *                 type: string
 *                 example: Abuja International Conference Centre
 *               category:
 *                 type: string
 *                 enum: [Music, Nightlife, Arts, Holidays, Hobbies, Business, Food & Drink, Other]
 *                 example: Business
 *               city:
 *                 type: string
 *                 maxLength: 80
 *                 example: Abuja
 *               state:
 *                 type: string
 *                 maxLength: 80
 *                 example: FCT
 *               startDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2027-03-15T09:00:00.000Z"
 *               endDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2027-03-15T17:00:00.000Z"
 *               ticketPrice:
 *                 type: number
 *                 minimum: 0
 *                 example: 2000
 *               totalTickets:
 *                 type: integer
 *                 minimum: 1
 *                 example: 100
 *               creatorReminderTimes:
 *                 type: array
 *                 items:
 *                   type: string
 *                   enum: [1_hour, 1_day, 1_week]
 *                 example: [1_day, 1_week]
 *               status:
 *                 type: string
 *                 enum: [draft, published]
 *                 default: draft
 *     responses:
 *       201:
 *         description: Event created successfully
 *       400:
 *         description: Invalid or missing event details
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Creator role required
 *       500:
 *         description: Event creation failed
 */

/**
 * @swagger
 * /api/events/my:
 *   get:
 *     tags:
 *       - Events
 *     summary: Get creator's events
 *     description: Retrieves all events created by the authenticated creator.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Your events retrieved successfully
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Creator role required
 *       500:
 *         description: Event retrieval failed
 */

/**
 * @swagger
 * /api/events/{id}:
 *   get:
 *     tags:
 *       - Events
 *     summary: Get a single event
 *     description: Retrieves a published event that has not ended.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB event ID
 *     responses:
 *       200:
 *         description: Event retrieved successfully
 *       400:
 *         description: Invalid event ID
 *       404:
 *         description: Event not found
 *       500:
 *         description: Event retrieval failed
 */

/**
 * @swagger
 * /api/events/{id}:
 *   put:
 *     tags:
 *       - Events
 *     summary: Update an event
 *     description: Updates an event owned by the authenticated creator.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB event ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - venue
 *               - startDate
 *               - endDate
 *               - ticketPrice
 *               - totalTickets
 *             properties:
 *               title:
 *                 type: string
 *                 example: Updated Tech Conference
 *               description:
 *                 type: string
 *                 example: Updated conference description.
 *               venue:
 *                 type: string
 *                 example: Abuja International Conference Centre
 *               category:
 *                 type: string
 *                 enum: [Music, Nightlife, Arts, Holidays, Hobbies, Business, Food & Drink, Other]
 *                 example: Business
 *               city:
 *                 type: string
 *                 maxLength: 80
 *                 example: Abuja
 *               state:
 *                 type: string
 *                 maxLength: 80
 *                 example: FCT
 *               startDate:
 *                 type: string
 *                 format: date-time
 *               endDate:
 *                 type: string
 *                 format: date-time
 *               ticketPrice:
 *                 type: number
 *                 minimum: 0
 *                 example: 2500
 *               totalTickets:
 *                 type: integer
 *                 minimum: 1
 *                 example: 150
 *               creatorReminderTimes:
 *                 type: array
 *                 items:
 *                   type: string
 *                   enum: [1_hour, 1_day, 1_week]
 *               status:
 *                 type: string
 *                 enum: [draft, published]
 *     responses:
 *       200:
 *         description: Event updated successfully
 *       400:
 *         description: Invalid event details or event ID
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Creator role required
 *       404:
 *         description: Event not found
 *       500:
 *         description: Event update failed
 */

/**
 * @swagger
 * /api/events/{id}/cancel:
 *   patch:
 *     tags:
 *       - Events
 *     summary: Cancel an event
 *     description: Cancels an event owned by the authenticated creator.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB event ID
 *     responses:
 *       200:
 *         description: Event cancelled successfully
 *       400:
 *         description: Invalid event ID or event already cancelled
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Creator role required
 *       404:
 *         description: Event not found
 *       500:
 *         description: Event cancellation failed
 */
