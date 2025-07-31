import { prisma } from '../utils/prismaClient.js';

export const createClassroomPost = async (req, res) => {
    const { classroomId } = req.params;
    const { content, attachments } = req.body;
    if (!content) return res.status(400).json({ message: "Post content is required." });
    try {
        const post = await prisma.classroomPost.create({
            data: { content, attachments, classroomId, authorId: req.user.id },
            include: { author: { select: { id: true, name: true, profileImage: true } } }
        });
        // You might want to emit a socket event here to notify clients in real-time
        res.status(201).json(post);
    } catch (error) { res.status(500).json({ message: "Failed to create post" }); }
};

export const getClassroomPosts = async (req, res) => {
    const { classroomId } = req.params;
    const { page = 1, limit = 10 } = req.query;
    try {
        const posts = await prisma.classroomPost.findMany({
            where: { classroomId },
            take: parseInt(limit),
            skip: (parseInt(page) - 1) * parseInt(limit),
            orderBy: { createdAt: 'desc' },
            include: { author: { select: { id: true, name: true, profileImage: true } } }
        });
        res.status(200).json(posts);
    } catch (error) { res.status(500).json({ message: "Failed to fetch posts" }); }
};
