import { bootstrapApplication } from '@angular/platform-browser';
import { statusGaugeConfig } from './app/status-gauge.config';
import { StatusGaugeComponent } from './app/status-gauge.component';

bootstrapApplication(StatusGaugeComponent, statusGaugeConfig)
  .catch((err) => console.error(err));
