import { PrismaClient } from "@prisma/client";

////////////////////NOT TESTED ////////////////////////////
const prisma = new PrismaClient();

const getPostByFilter = async (req, res) => {
  try {
    const { filter } = req.query;

    let roleFilter = {};
    if (filter === 'Students') {
      roleFilter = { role: 'STUDENT' };
    } else if (filter === 'Teachers') {
      roleFilter = { role: 'PROFESSOR' };
    } else if (filter === 'Groups') {
      roleFilter = { department: { contains: 'Group' } };
    } else if (filter === 'Classroom') {
      roleFilter = { department: { contains: 'Classroom' } };
    }

    const posts = await prisma.post.findMany({
      where: filter === 'All' ? {} : {
        author: roleFilter
      },
      orderBy: { createdAt: 'desc' },
      include: {
        author: {
          select: {
            name: true,
            role: true,
            email: true,
            department: true
          }
        },
        comments: true,
        likes: true
      }
    });

    return res.status(200).json({ success: true, posts });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Filter failed', error: error.message });
  }
};

export default getPostByFilter;
