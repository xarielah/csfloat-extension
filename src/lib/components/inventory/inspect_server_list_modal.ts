import {html, HTMLTemplateResult, nothing} from 'lit';
import {property, state} from 'lit/decorators.js';
import {FloatElement} from '../custom';
import {CustomElement} from '../injectors';
import {listItemModalStyles} from './list_item_modal_styles';
import {gServerFetcher} from '../../services/server_fetcher';
import {Item} from '../../types/float_market';
import {InspectServerInfo, MapMetadata} from '../../bridge/handlers/fetch_inspect_servers_list';

@CustomElement()
export class InspectServerListModal extends FloatElement {
    static styles = [...FloatElement.styles, ...listItemModalStyles];

    @state()
    private isClosing = false;

    @state()
    private servers: any[] = [];

    @property()
    private item!: Item;

    @state()
    private isLoading = false;

    @state()
    private currentServer: InspectServerInfo | null = null;

    @state()
    private error: string | null = null;

    async connectedCallback() {
        super.connectedCallback();

        this.servers = await this.fetchServers();

        console.log(this.servers);
    }

    async handleModalClose() {
        this.isClosing = true;
        await new Promise((resolve) => setTimeout(resolve, 200)); // Wait for animation
        this.dispatchEvent(new CustomEvent('close'));
    }

    async fetchServers(): Promise<any> {
        // gs_sig and serialized_inspect are required to equip the item
        // for the user, I also use it to cache the request in the fetcher
        if (!this.item.serialized_inspect || !this.item.gs_sig) {
            return []; // TODO: Error case, change this
        }

        this.isLoading = true;

        try {
            const result = await gServerFetcher.fetch({
                inspectSignature: this.item.gs_sig,
            });

            console.log(result);
            return result;
        } catch (error) {
            console.error('Error fetching servers:', error);
            return [];
        } finally {
            this.isLoading = false;
        }
    }

    get getMapMetadata(): MapMetadata | null {
        if (this.currentServer === null) return null;
        const map = this.servers.find((server) => server.map === this.currentServer!.map);
        return map ?? null;
    }

    render(): HTMLTemplateResult {
        return html`
            <div
                class="modal-backdrop ${this.isClosing ? 'closing' : ''}"
                @click="${(e: Event) => {
                    if (e.target === e.currentTarget) this.handleModalClose();
                }}"
            >
                <div class="modal-content ${this.isClosing ? 'closing' : ''}">
                    <div class="modal-header">
                        <div class="modal-header-left">
                            <div class="modal-icon" style="color: #237bff;">
                                <svg
                                    width="100%"
                                    height="100%"
                                    viewBox="0 0 48 48"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fit=""
                                    preserveAspectRatio="xMidYMid meet"
                                    focusable="false"
                                >
                                    <path
                                        d="M42 29V12.6666C42 9.72113 39.6122 7.33331 36.6667 7.33331H11.3333C8.38781 7.33331 6 9.72113 6 12.6666V30C6 32.9455 8.38781 35.3333 11.3333 35.3333H28"
                                        stroke="currentColor"
                                        stroke-width="4"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    ></path>
                                    <path
                                        d="M12.666 42.3333H35.3327"
                                        stroke="currentColor"
                                        stroke-width="4"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    ></path>
                                    <path
                                        d="M23.8333 28.6667C27.8834 28.6667 31.1667 25.3834 31.1667 21.3333C31.1667 17.2832 27.8834 14 23.8333 14C19.7832 14 16.5 17.2832 16.5 21.3333C16.5 25.3834 19.7832 28.6667 23.8333 28.6667Z"
                                        stroke="currentColor"
                                        stroke-width="4"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    ></path>
                                    <path
                                        d="M28.959 26.576L37.8337 35.3333"
                                        stroke="currentColor"
                                        stroke-width="4"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    ></path>
                                </svg>
                            </div>
                            <div class="modal-header-text">
                                <h2 class="modal-title">Test Skin In-Server</h2>
                                <span class="modal-subtitle"> Select a server to test the skin in.</span>
                            </div>
                        </div>
                        <button class="close-button" @click="${this.handleModalClose}">×</button>
                    </div>
                    <div class="">
                        <div>Server Name</div>
                        <div>Player Count</div>
                        <div>Map Name</div>
                    </div>
                    <div class="modal-body">
                        ${this.isLoading
                            ? html`<div class="skeleton skeleton-text" style="width: 100%;"></div>`
                            : nothing}
                        ${this.error ? html`<div class="error-message">${this.error}</div>` : ''}
                        ${!this.isLoading && !this.error && this.servers.length === 0
                            ? html`<div>No servers found.</div>`
                            : nothing}
                    </div>
                </div>
            </div>
        `;
    }
}
