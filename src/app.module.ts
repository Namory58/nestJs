import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
// import de tout les services pour evitier les erreurs 
@Module({
  imports: [UserModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
