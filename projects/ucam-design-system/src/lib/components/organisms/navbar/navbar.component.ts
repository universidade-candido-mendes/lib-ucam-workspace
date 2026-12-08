import { Component, ChangeDetectionStrategy, computed, inject, input, signal } from '@angular/core';
import { type ClassValue } from 'clsx';
import { mergeClasses } from '../../../utils/merge-classes';
import { UcamUserProfile } from '../../../ucam-design-system.model';
import { UcamDesignSystemService } from '../../../ucam-design-system.service';
import { UcamProfileComponent } from '../profile/profile.component';

@Component({
    selector: 'ucam-navbar',
    imports: [
        UcamProfileComponent
    ],
    templateUrl: './navbar.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  private dsService = inject(UcamDesignSystemService);

  readonly class = input<ClassValue>('');
  protected readonly hostClasses = computed(() => mergeClasses('block w-full', this.class()));

  userprofile = signal<UcamUserProfile | undefined>(undefined);

  constructor() {
    this.userprofile.set(this.dsService.userProfile);
  }

  toggleNav() {
    this.dsService.toggleNav();
  }
}
