import { Component, OnDestroy, OnInit } from '@angular/core';
import { I18nService } from './shared/i18n.service';
import { environment } from './environments/environment.prod';

@Component({
  selector: 'lib-draganddrop',
  templateUrl: './draganddrop.component.html',
  styleUrls: ['./draganddrop.component.scss']
})
export class DraganddropComponent implements OnInit, OnDestroy {
  title = 'angular-form-builder';

  constructor(private i18nService: I18nService) {
    
  }

  ngOnInit() {
    // Setup translations
    this.i18nService.init(environment.defaultLanguage, environment.supportedLanguages);
  }

  ngOnDestroy() {
    this.i18nService.destroy();
  }

}