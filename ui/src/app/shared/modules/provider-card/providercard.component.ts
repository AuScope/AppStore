import { Component, inject, Input, ChangeDetectionStrategy } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';

/**
 * Used to create a set of card on the screen which user can click on to select
 * a particular provider
 */
@Component({
    selector: 'app-provider-card',
    templateUrl: './providercard.component.html',
    styleUrls: ['./providercard.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ProviderCardComponent {

    @Input() bgClass!: string;
    @Input() icon!: string;
    @Input() count!: number;
    @Input() label!: string;
    @Input() data!: number;
    @Input() providerPath!: string;
    @Input() prePath = '';
    @Input() infoLink = '';
    @Input() pInfoMessage!: string;
    @Input() srcUrl!: string;

    router = inject(Router);

    constructor() {
        // If this website sits in a subdirectory of web server's 'document root' directory
        if (environment.usePrePath) {
            this.prePath = environment.prePath;
        }
    }

    /**
     * Navigates the browser to a new page of models associated with a certain provider,
     * but only if there are more than zero models
     * @param modelCount number of models belonging to that provider
     */
    public navigateToProvider(modelCount: number) {
        if (modelCount > 0) {
            this.router.navigate([this.prePath + '/provider/' + this.providerPath]);
        }
    }

    /**
     * Navigates the browser to a new page to view the chosen model
     */
    public navigateToModel() {
        window.open(this.srcUrl, '_blank', 'noopener,noreferrer');
    }

    /**
     * Open up a window to more information about the provider
     */
    public openInfoLink() {
        window.open(this.infoLink, '_blank', 'noopener,noreferrer');
    }
}
