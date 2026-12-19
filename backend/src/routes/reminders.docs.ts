
/**
 * @swagger
 * /api/reminders/event/{eventId}:
 *   put:
 *     tags:
 *       - Reminders
 *     summary: Set event reminder preferences
 *     description: Saves or updates reminder timings for an upcoming published event. An empty array disables reminders.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: eventId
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
 *               - reminderTimes
 *             properties:
 *               reminderTimes:
 *                 type: array
 *                 uniqueItems: true
 *                 items:
 *                   type: string
 *                   enum: [1_hour, 1_day, 1_week]
 *                 example: [1_day, 1_week]
 *     responses:
 *       200:
 *         description: Event reminders saved or disabled successfully
 *       400:
 *         description: Invalid event ID or reminder timings
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Eventee role required
 *       404:
 *         description: Upcoming published event not found
 *       500:
 *         description: Reminder update failed
 */

/**
 * @swagger
 * /api/reminders/my:
 *   get:
 *     tags:
 *       - Reminders
 *     summary: Get my reminders
 *     description: Retrieves all reminder preferences belonging to the authenticated eventee.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Your reminders retrieved successfully
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Eventee role required
 *       500:
 *         description: Reminder retrieval failed
 */

/**
 * @swagger
 * /api/reminders/event/{eventId}:
 *   delete:
 *     tags:
 *       - Reminders
 *     summary: Delete an event reminder
 *     description: Deletes the authenticated eventee's reminder preference for an event.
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
 *         description: Event reminder deleted successfully
 *       400:
 *         description: Invalid event ID
 *       401:
 *         description: Authentication required or invalid token
 *       403:
 *         description: Eventee role required
 *       404:
 *         description: Reminder not found
 *       500:
 *         description: Reminder deletion failed
 */
