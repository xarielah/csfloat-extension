import {css, html, HTMLTemplateResult, nothing} from 'lit';
import {property, state} from 'lit/decorators.js';
import {Item} from '../../types/float_market';
import {FloatElement} from '../custom';
import {CustomElement} from '../injectors';
import './inspect_server_list_modal';

@CustomElement()
export class InspectItemButton extends FloatElement {
    static styles = [
        ...FloatElement.styles,
        css`
            .container {
                margin-bottom: 10px;
            }

            .inspect-btn-container {
                margin: 10px 0 10px 0;
                padding: 5px;
                width: fit-content;
                border: solid 1px rgb(56 64 77);
                background-color: rgb(43 48 57);
                border-radius: 3px;
                display: flex;
                align-items: center;
            }

            .inspect-btn {
                font-size: 15px;
                display: flex;
                align-items: center;
                color: #ebebeb;
                text-decoration: none;
                gap: 8px;
            }
        `,
    ];

    @property()
    private item: Item | undefined;

    @state()
    private showServersModal = false;

    async connectedCallback() {
        super.connectedCallback();
    }

    private handleOpenModal() {
        // TODO:
        // 1. Send 'equip' request to:
        // POST https://gs-api.csfloat.com/api/v1/players/equip {"serialized_inspect_link":"steam://rungame/730/76561202255233023/+csgo_econ_action_preview%200018A62720A24E2806300338DDBCE7F00340AD0686D9467A","gs_sig":"76a47a1954cf286209e7"}

        // 2. Fetch servers and populate state accordingly from: - DONE!
        // GET https://gs-api.csfloat.com/api/v1/servers

        // If any requests fail, log error
        // Check how to make this feature needs to be conditioned to logged users only
        // Check how to make API calls, and make them only when necessary (e.g. if user is not logged in, don't make calls)
        this.showServersModal = true;
    }

    protected render(): HTMLTemplateResult {
        // If no item, don't render anything
        if (!this.item) return html``;

        return html`
            <div class="inspect-btn-container">
                <a class="inspect-btn" @click=${() => this.handleOpenModal()}>
                    <svg
                        width="20"
                        height="20"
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
                    Test Skin In-Server
                </a>
            </div>

            ${this.showServersModal && this.item
                ? html`
                      <csfloat-inspect-server-list-modal
                          .item=${this.item}
                          @close=${() => (this.showServersModal = false)}
                      >
                      </csfloat-inspect-server-list-modal>
                  `
                : nothing}
        `;
    }
}
