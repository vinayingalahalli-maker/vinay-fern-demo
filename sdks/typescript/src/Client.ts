import { CustomerEduApiEnvironment } from './http/environment';
import {
  BaseClientOptions,
  BaseRequestOptions,
  NormalizedClientOptions,
  core,
  normalizeClientOptions,
} from './http/types';
import { Supplier } from './http/utils/supplier';
import { makePassthroughRequest } from './http/utils/passthrough-request';
import { RUNTIME } from './http/utils/runtime';
import { EligibilityClient } from './api/resources/eligibility';
import { CoveragePoliciesClient } from './api/resources/coveragePolicies';
import { PriorAuthorizationsClient } from './api/resources/priorAuthorizations';

export declare namespace CustomerEduApiClient {
  export type Options = BaseClientOptions;
  export interface RequestOptions extends BaseRequestOptions {}
}

export class CustomerEduApiClient {
  protected readonly _options: NormalizedClientOptions<BaseClientOptions>;

  protected _eligibility: EligibilityClient | undefined;

  protected _coveragePolicies: CoveragePoliciesClient | undefined;

  protected _priorAuthorizations: PriorAuthorizationsClient | undefined;

  constructor(options: BaseClientOptions = {}) {
    this._options = normalizeClientOptions(options);
  }

  public get eligibility(): EligibilityClient {
    return (this._eligibility ??= new EligibilityClient(this._options));
  }

  public get coveragePolicies(): CoveragePoliciesClient {
    return (this._coveragePolicies ??= new CoveragePoliciesClient(this._options));
  }

  public get priorAuthorizations(): PriorAuthorizationsClient {
    return (this._priorAuthorizations ??= new PriorAuthorizationsClient(this._options));
  }

  /**
   * Escape hatch for calling an endpoint this SDK doesn't wrap: resolves `input` against the
   * configured baseUrl/environment, applies the SDK's default headers, auth, timeout, and retry
   * policy, and returns the raw `Response` — no request/response schema validation.
   */
  public async fetch(
    input: Request | string | URL,
    init?: RequestInit,
    requestOptions?: core.PassthroughRequest.RequestOptions,
  ): Promise<Response> {
    const identityHeaders = {
      'X-Fern-Language': 'JavaScript',
      'X-Fern-SDK-Name': 'postcare-plus-ts',
      'X-Fern-SDK-Version': '1.0.0',
      'User-Agent': 'postcare-plus-ts/1.0.0',
      'X-Fern-Runtime': RUNTIME.type,
      ...(RUNTIME.version !== undefined ? { 'X-Fern-Runtime-Version': RUNTIME.version } : {}),
    };
    return makePassthroughRequest(
      input,
      init,
      {
        baseUrl: this._options.baseUrl ?? this._options.environment,
        headers: { ...identityHeaders, ...this._options.headers },
        timeoutInSeconds: this._options.timeoutInSeconds,
        maxRetries: this._options.maxRetries,
        fetch: this._options.fetch,
        logging: this._options.logging,
      },
      requestOptions,
    );
  }
}
