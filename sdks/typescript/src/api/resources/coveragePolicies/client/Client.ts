import * as core from '../../../../core';
import type * as CustomerEduApi from '../../..';
import { BaseService } from '../../../../services/base-service';
import {
  BaseClientOptions,
  BaseRequestOptions,
  ContentType,
  HttpResponse,
} from '../../../../http/types';
import { RequestBuilder } from '../../../../http/transport/request-builder';
import { SerializationStyle } from '../../../../http/serialization/base-serializer';
import { CustomerEduApiError } from '../../../../http/errors/throwable-error';
import { HttpResponsePromise, WithRawResponse } from '../../../../http/response-promise';
import { Supplier, resolveHeaders } from '../../../../http/utils/supplier';
import { CustomerEduApiEnvironment } from '../../../../http/environment';
import { CoveragePolicy, coveragePolicyResponse } from '../../../types/CoveragePolicy';
import { Error_ } from '../../../types/Error_';
import { GetCoveragePolicyRequest } from './requests';

export declare namespace CoveragePoliciesClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for CoveragePolicies operations.
 * Provides methods to interact with CoveragePolicies-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class CoveragePoliciesClient extends BaseService {
  protected getCoveragePolicyConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for getCoveragePolicy.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetCoveragePolicyConfig(config: Partial<BaseClientOptions>): this {
    this.getCoveragePolicyConfig = config;
    return this;
  }

  /**
   * New in v2. Returns whether a procedure requires prior authorization and the coverage criteria used by the PA Triage Assistant to produce a triage recommendation.
   * @param {CustomerEduApi.GetCoveragePolicyRequest} request
   * @param {CoveragePoliciesClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<CustomerEduApi.CoveragePolicy>} - Coverage policy details
   *
   * @throws {@link CustomerEduApi.NotFoundError}
   * @throws {@link errors.CustomerEduApiError}
   * @throws {@link errors.CustomerEduApiTimeoutError}
   *
   * @example
   *     await client.coveragePolicies.getCoveragePolicy({
   *         procedureCode: "70551"
   *     })
   */
  getCoveragePolicy(
    request: CustomerEduApi.GetCoveragePolicyRequest,
    requestOptions?: CoveragePoliciesClient.RequestOptions,
  ): HttpResponsePromise<CustomerEduApi.CoveragePolicy> {
    return HttpResponsePromise.fromPromise(this.__getCoveragePolicy(request, requestOptions));
  }
  private async __getCoveragePolicy(
    request: CustomerEduApi.GetCoveragePolicyRequest,
    requestOptions?: CoveragePoliciesClient.RequestOptions,
  ): Promise<WithRawResponse<CustomerEduApi.CoveragePolicy>> {
    const resolvedConfig = this.getResolvedConfig(this.getCoveragePolicyConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/coverage-policies/{procedureCode}')
      .setRequestSchema(core.cast.identity<unknown>())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: coveragePolicyResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([404])
      .addPathParam({
        key: 'procedureCode',
        value: request.procedureCode,
      })
      .build();
    return this.client.callWithRawResponse<CustomerEduApi.CoveragePolicy>(_request);
  }
}
