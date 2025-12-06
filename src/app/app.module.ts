import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WelcomeComponent } from './welcome/welcome.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { FooterComponent } from './commoncomponent/footer/footer.component';
import { NavbarComponent } from './commoncomponent/navbar/navbar.component';
import { IphoneComponent } from './navigratingcomponent/iphone/iphone.component';
import { AndroidComponent } from './navigratingcomponent/android/android.component';
import { HelpComponent } from './navigratingcomponent/help/help.component';
import { CompanyComponent } from './navigratingcomponent/company/company.component';
import { SigninComponent } from './navigratingcomponent/signin/signin.component';
import { BannerComponent } from './welcome/banner/banner.component';
import { AndroidUserComponent } from './welcome/android-user/android-user.component';
import { MobileSecurityComponent } from './welcome/mobile-security/mobile-security.component';
import { SpywareComponent } from './welcome/spyware/spyware.component';
import { AboutComponent } from './welcome/about/about.component';
import { FindComponent } from './welcome/find/find.component';
import { LastestComponent } from './welcome/lastest/lastest.component';


@NgModule({
  declarations: [
    AppComponent,
    WelcomeComponent,
    PagenotfoundComponent,
    FooterComponent,
    NavbarComponent,
    IphoneComponent,
    AndroidComponent,
    HelpComponent,
    CompanyComponent,
    SigninComponent,
    BannerComponent,
    AndroidUserComponent,
    MobileSecurityComponent,
    SpywareComponent,
    AboutComponent,
    FindComponent,
    LastestComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
