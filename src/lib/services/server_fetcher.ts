import {Job, SimpleCachedQueue} from '../utils/queue';
import {ClientSend} from '../bridge/client';
import {
    FetchInspectServersInfoRequest,
    FetchInspectServersInfoResponse,
    FetchInspectServersList,
    InspectServerInfo,
} from '../bridge/handlers/fetch_inspect_servers_list';

class InspectJob extends Job<FetchInspectServersInfoRequest> {
    hashCode(): string {
        return this.data.inspectSignature;
    }
}

class ServerFetcher extends SimpleCachedQueue<
    FetchInspectServersInfoRequest,
    FetchInspectServersInfoResponse['servers']
> {
    constructor() {
        /** allow up to 1 simultaneous inspect servers fetch reqs */
        super(1);
    }

    fetch(req: FetchInspectServersInfoRequest): Promise<FetchInspectServersInfoResponse['servers']> {
        return this.add(new InspectJob(req));
    }

    protected async process(req: FetchInspectServersInfoRequest): Promise<FetchInspectServersInfoResponse['servers']> {
        const resp = await ClientSend(FetchInspectServersList, req);
        return resp.servers;
    }
}

export const gServerFetcher = new ServerFetcher();
