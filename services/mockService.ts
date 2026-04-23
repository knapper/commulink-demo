/// <reference types="vite/client" />
import { User, Announcement, Community, BloodType } from '../types';

// Mock data store for local run
const mockCommunities: Record<string, Community> = {
  'faraway-village': {
    id: 'faraway-village',
    name: 'Far Away Village',
    type: 'Neighborhood',
    logoUrl: 'https://via.placeholder.com/150/3b82f6/ffffff?text=FV'
  },
  'this-code-works': {
    id: 'this-code-works',
    name: 'Local Demo Community',
    type: 'Other',
    logoUrl: 'https://via.placeholder.com/150/10b981/ffffff?text=LDC'
  }
};

let mockUsers: User[] = [
  {
    id: 'user-1',
    communityId: 'faraway-village',
    username: 'admin',
    fullName: 'Admin User',
    email: 'admin@favillage.com',
    avatarUrl: 'https://i.pravatar.cc/150?u=1',
    phone: '555-0000',
    address: '123 Server Rd',
    profession: 'Administrator',
    bloodType: BloodType.UNKNOWN,
    allowContact: false,
    isDonor: false,
    isBloodDonor: false,
    gender: 'Other',
    dateOfBirth: '1980-01-01'
  },
  {
    id: 'user-2',
    communityId: 'faraway-village',
    username: 'john',
    fullName: 'John Doe',
    email: 'john@example.com',
    avatarUrl: 'https://i.pravatar.cc/150?u=2',
    phone: '555-0100',
    address: '456 Main St',
    profession: 'Teacher',
    bloodType: BloodType.O_POS,
    allowContact: true,
    isDonor: true,
    isBloodDonor: true,
    gender: 'Male',
    dateOfBirth: '1985-06-15'
  },
  {
    id: 'user-3',
    communityId: 'faraway-village',
    username: 'demo',
    fullName: 'Demo User',
    email: 'demo@local.com',
    avatarUrl: 'https://i.pravatar.cc/150?u=3',
    phone: '555-9999',
    address: '789 Demo Ave',
    profession: 'Tester',
    bloodType: BloodType.AB_POS,
    allowContact: true,
    isDonor: false,
    isBloodDonor: true,
    gender: 'Female',
    dateOfBirth: '1990-12-12'
  }
];

let mockAnnouncements: Announcement[] = [
  {
    id: 'ann-1',
    communityId: 'faraway-village',
    title: 'Heavy snow expected this weekend',
    description: '15-20 cm of snow expected starting this Friday night. Please prepare accordingly and check on neighbors.',
    category: 'General',
    authorId: 'user-1',
    authorName: 'Admin User',
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 86400000 * 7).toISOString()
  },
  {
    id: 'ann-2',
    communityId: 'this-code-works',
    title: 'Welcome to Local Demo',
    description: 'This app is running entirely locally in your browser!',
    category: 'General',
    authorId: 'user-3',
    authorName: 'Demo User',
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 86400000 * 7).toISOString()
  }
];

class ApiService {
  async login(communityId: string, username: string): Promise<{ user: User; community: Community }> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const community = mockCommunities[communityId];
        if (!community) {
          reject(new Error('Community not found. Try "faraway-village" or "this-code-works".'));
          return;
        }
        
        const user = mockUsers.find(u => u.communityId === communityId && u.username === username);
        if (!user) {
          // Auto-create a user for demo purposes if not existing
          const newUser: User = {
            id: `user-${Date.now()}`,
            communityId,
            username,
            fullName: `${username}`,
            email: `${username}@demo.com`,
            avatarUrl: `https://i.pravatar.cc/150?u=${Date.now()}`,
            phone: '555-0000',
            address: '123 Fake St',
            profession: 'New Member',
            bloodType: BloodType.UNKNOWN,
            allowContact: true,
            isDonor: false,
            isBloodDonor: false,
            gender: 'Prefer not to say',
            dateOfBirth: '2000-01-01'
          };
          mockUsers.push(newUser);
          resolve({ user: newUser, community });
          return;
        }
        
        resolve({ user, community });
      }, 500);
    });
  }

  async getUsers(communityId: string): Promise<User[]> {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(mockUsers.filter(u => u.communityId === communityId));
      }, 300);
    });
  }

  async getAnnouncements(communityId: string): Promise<Announcement[]> {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(mockAnnouncements.filter(a => a.communityId === communityId).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      }, 300);
    });
  }

  async createAnnouncement(announcement: Announcement): Promise<void> {
    return new Promise(resolve => {
      setTimeout(() => {
        mockAnnouncements.push({
          ...announcement,
          id: `ann-${Date.now()}`
        });
        resolve();
      }, 300);
    });
  }

  async updateUserProfile(user: User): Promise<User> {
    return new Promise(resolve => {
      setTimeout(() => {
        const index = mockUsers.findIndex(u => u.id === user.id);
        if (index !== -1) {
          mockUsers[index] = { ...mockUsers[index], ...user };
        }
        resolve(user);
      }, 300);
    });
  }
}

export const mockService = new ApiService();