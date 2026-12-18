import {
    Component,
    ChangeDetectionStrategy,
    signal,
    computed
} from '@angular/core';

import { routerTransition } from '../../router.animations';
import { ModelInfoService } from '../../shared/services/model-info.service';

interface SearchableApplication {
    name: string;
    icon: string;
    colourClass: string;
    srcUrl: string;
    infoUrl: string;
    infoMessage: string;
    providerName: string;
    providerPath: string;
}

@Component({
    selector: 'app-providerselection',
    templateUrl: './providerselection.component.html',
    styleUrls: ['./providerselection.component.scss'],
    animations: [routerTransition()],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ProviderSelectionComponent {

    // Providers displayed in browse mode
    readonly sources = signal<any[]>([]);

    // Flattened applications from all providers
    readonly applications = signal<SearchableApplication[]>([]);

    readonly searchTerm = signal('');

    readonly isSearching = computed(() =>
        this.searchTerm().trim().length > 0
    );

    // Providers matching the search
    readonly matchingProviders = computed(() => {
        const term = this.searchTerm().trim().toLowerCase();

        if (!term) {
            return [];
        }

        return this.sources().filter(source => {
            const name = source.name?.toLowerCase() ?? '';
            const description = source.infoMessage?.toLowerCase() ?? '';

            return name.includes(term) || description.includes(term);
        });
    });

    // Applications matching the search
    readonly matchingApplications = computed(() => {
        const term = this.searchTerm().trim().toLowerCase();

        if (!term) {
            return [];
        }

        return this.applications().filter(application => {
            const name = application.name?.toLowerCase() ?? '';
            const description = application.infoMessage?.toLowerCase() ?? '';

            return name.includes(term) || description.includes(term);
        });
    });

    readonly hasSearchResults = computed(() =>
        this.matchingProviders().length > 0 ||
        this.matchingApplications().length > 0
    );

    constructor(private modelInfoService: ModelInfoService) {
        // Load provider information
        this.modelInfoService.getProviderInfo().then(res => {
            this.sources.set(res);
        });

        // Load applications from the complete provider model mapping
        this.modelInfoService.getProviderModelInfo().then(providerModels => {
            const applications: SearchableApplication[] = [];

            for (const [providerPath, provider] of Object.entries(providerModels)) {
                const providerData = provider as any;

                for (const model of providerData.models ?? []) {
                    applications.push({
                        name: model.name,
                        icon: model.icon,
                        colourClass: model.colourClass,
                        srcUrl: model.srcUrl,
                        infoUrl: model.infoUrl,
                        infoMessage: model.infoMessage,
                        providerName: providerData.name,
                        providerPath
                    });
                }
            }
            this.applications.set(applications);
        });
    }

    onSearch(event: Event): void {
        this.searchTerm.set((event.target as HTMLInputElement).value);
    }

    clearSearch(): void {
        this.searchTerm.set('');
    }
}
