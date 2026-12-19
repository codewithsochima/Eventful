
/**
 * @swagger
 * /api/users/me:
 *   get:
 *     tags:
 *       - Users
 *     summary: Get logged-in user's profile
 *     description: Retrieves the profile of the authenticated user.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile retrieved successfully
 *       401:
 *         description: Authentication required or invalid token
 *       404:
 *         description: User account not found
 *       500:
 *         description: Profile retrieval failed
 */

/**
 * @swagger
 * /api/users/me:
 *   put:
 *     tags:
 *       - Users
 *     summary: Update logged-in user's profile
 *     description: Updates the full name of the authenticated user.
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullName
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: John Doe
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *       400:
 *         description: A valid full name is required
 *       401:
 *         description: Authentication required or invalid token
 *       404:
 *         description: User account not found
 *       500:
 *         description: Profile update failed
 */
