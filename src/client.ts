import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Baselines } from "./resources/baselines.js";
import { Controls } from "./resources/controls.js";
import { LandingZones } from "./resources/landing-zones.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Control Tower. 9 operation(s).
 */
export class AmazonControlTowerClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #baselines?: Baselines;
  #controls?: Controls;
  #landingZones?: LandingZones;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_CONTROL_TOWER_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonControlTowerClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get baselines(): Baselines {
    return (this.#baselines ??= new Baselines(this.#rawClient, this.#servers, this.#auth));
  }

  get controls(): Controls {
    return (this.#controls ??= new Controls(this.#rawClient, this.#servers, this.#auth));
  }

  get landingZones(): LandingZones {
    return (this.#landingZones ??= new LandingZones(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
