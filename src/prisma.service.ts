import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from 'generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {

  // Connexion à la base de données quand le module démarre
  async onModuleInit() {
    try {
      await this.$connect();
      console.log('Prisma connecté à la base MySQL');
    } catch (error) {
      console.error('Erreur de connexion Prisma :', error);
    }
  }

  // Déconnexion propre à la fermeture du module
  async onModuleDestroy() {
    try {
      await this.$disconnect();
      console.log('Prisma déconnecté de la base MySQL');
    } catch (error) {
      console.error('Erreur lors de la déconnexion Prisma :', error);
    }
  }
}
