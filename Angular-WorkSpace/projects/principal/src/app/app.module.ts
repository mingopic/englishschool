import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NgModule } from '@angular/core';
import { DraganddropModule } from 'draganddrop';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    DraganddropModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
