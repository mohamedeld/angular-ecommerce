import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MegaMenuComponent } from './mega-menu/mega-menu.component';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  imports: [RouterLink, MegaMenuComponent, TranslatePipe],
})
export class HeaderComponent {
  showMenu = signal(false);
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);

  readonly languages = [
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' },
  ];
  readonly currentLang = signal(this.translate.getCurrentLang() ?? 'en');

  toggleMenu(isShow: boolean) {
    this.showMenu.set(isShow);
  }

  switchLang(lang: string) {
    if (lang === this.currentLang()) return;

    this.translate.use(lang).subscribe(() => {
      this.currentLang.set(lang);

      // RTL / LTR direction
      this.document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      this.document.documentElement.lang = lang;

      // Persist choice
      localStorage.setItem('lang', lang);
    });
  }
}
