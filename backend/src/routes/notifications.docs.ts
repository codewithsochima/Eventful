
/**
 * @swagger
 * /api/notifications/my:
 *   get:
 *     tags:
 *       - Notifications
 *     summary: Get my notifications
 *     description: Retrieves notifications belonging to the authenticated user, including the total and unread counts.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Notifications retrieved successfully
 *       401:
 *         description: Authentication required or invalid token
 *       500:
 *         description: Notification retrieval failed
 *
 * /api/notifications/{id}/read:
 *   patch:
 *     tags:
 *       - Notifications
 *     summary: Mark a notification as read
 *     description: Marks a notification belonging to the authenticated user as read.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB notification ID
 *     responses:
 *       200:
 *         description: Notification marked as read
 *       400:
 *         description: Invalid notification ID
 *       401:
 *         description: Authentication required or invalid token
 *       404:
 *         description: Notification not found
 *       500:
 *         description: Notification update failed
 *
 * /api/notifications/read-all:
 *   patch:
 *     tags:
 *       - Notifications
 *     summary: Mark all notifications as read
 *     description: Marks all unread notifications belonging to the authenticated user as read.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All notifications marked as read
 *       401:
 *         description: Authentication required or invalid token
 *       500:
 *         description: Notification update failed
 */
