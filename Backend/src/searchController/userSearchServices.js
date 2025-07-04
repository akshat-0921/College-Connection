import { PrismaClient } from "@prisma/client";
export const prisma = new PrismaClient();


export class UserSearchService {
  constructor(prismaClient) {
    this.prisma = prismaClient;
  }

  async scholarIdSearch(query) {
    if (!/\d/.test(query)) return [];
    return await this.prisma.user.findMany({
      where: { scholarId: { contains: query, mode: "insensitive" } }
    });
  }

  async nameSearch(query) {
    if (!query || query.length < 2) return [];
    return await this.prisma.user.findMany({
      where: { name: { contains: query, mode: "insensitive" } }
    });
  }

  async departmentSearch(query) {
    return await this.prisma.user.findMany({
      where: { department: { contains: query, mode: "insensitive" } }
    });
  }

  async fuzzySearch(query) {
    const users = await this.prisma.user.findMany();
    return users.filter(u => u.name.toLowerCase().includes(query.toLowerCase()));
  }

  combineAndRankResults(resultsArray) {
    const combined = new Map();
    resultsArray.flat().forEach(user => {
      if (!combined.has(user.id)) combined.set(user.id, user);
    });
    return Array.from(combined.values());
  }

  async searchUsers(query) {
    const results = await Promise.all([
      this.scholarIdSearch(query),
      this.nameSearch(query),
      this.departmentSearch(query),
      this.fuzzySearch(query)
    ]);
    return this.combineAndRankResults(results);
  }
}

export const userSearchService = new UserSearchService(prisma);
