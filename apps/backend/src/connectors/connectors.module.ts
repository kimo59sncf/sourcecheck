import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConnectorsService } from './connectors.service';

@Module({
  imports: [
    HttpModule.register({
      timeout: 10000,
      maxRedirects: 5,
    }),
  ],
  providers: [ConnectorsService],
  exports: [ConnectorsService],
})
export class ConnectorsModule {}