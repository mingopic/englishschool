import { NgModule, LOCALE_ID } from '@angular/core';
import { CommonModule, HashLocationStrategy, LocationStrategy } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http'
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { RouterModule } from '@angular/router';
import { ChartModule } from 'primeng/chart';
import { TimelineModule } from 'primeng/timeline';
import { TableModule } from 'primeng/table';
import { TreeTableModule } from 'primeng/treetable';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { KeyFilterModule } from 'primeng/keyfilter';

import { ToastModule } from 'primeng/toast';
import { PanelModule } from 'primeng/panel';
import { CheckboxModule } from 'primeng/checkbox';
import { CalendarModule } from 'primeng/calendar';
import { AccordionModule } from 'primeng/accordion';
import { DialogModule } from 'primeng/dialog';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { FileUploadModule } from 'primeng/fileupload';
import { InputSwitchModule } from 'primeng/inputswitch';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { MultiSelectModule } from 'primeng/multiselect';
import { MessageModule } from 'primeng/message';
import { MessagesModule } from 'primeng/messages';
import { NgxSpinnerModule } from "ngx-spinner";
import { MatTabsModule } from '@angular/material/tabs';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

export function HttpLoaderFactory(http: HttpClient) {
    return new TranslateHttpLoader();
}

import localEs from '@angular/common/locales/es'
import { registerLocaleData } from '@angular/common';
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { DraganddropModule } from 'draganddrop';
registerLocaleData(localEs, 'es')

@NgModule({
    declarations: [
    ],
    bootstrap: [
    ]
    , imports: [
        CommonModule,
        DraganddropModule,
        TableModule,
        DialogModule,
        DropdownModule,
        IconFieldModule,
        InputIconModule,
        InputTextModule,
        RouterModule,
        BrowserModule,
        FormsModule,
        ReactiveFormsModule,
        ChartModule,
        TimelineModule,
        TreeTableModule,
        ButtonModule,
        TagModule,
        KeyFilterModule,
        ToastModule,
        PanelModule,
        CheckboxModule,
        CalendarModule,
        AccordionModule,
        AutoCompleteModule,
        FileUploadModule,
        InputSwitchModule,
        ConfirmPopupModule,
        MultiSelectModule,
        MessageModule,
        MessagesModule,
        NgxSpinnerModule,
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: HttpLoaderFactory,
                deps: [HttpClient]
            }
        }),
        MatTabsModule,
        NgbModule,
        IconField,
        InputIcon
    ], providers: [
        { provide: LOCALE_ID, useValue: 'es' },
        { provide: LocationStrategy, useClass: HashLocationStrategy },
        provideHttpClient(withInterceptorsFromDi())
    ]
})
export class AppModule { }
