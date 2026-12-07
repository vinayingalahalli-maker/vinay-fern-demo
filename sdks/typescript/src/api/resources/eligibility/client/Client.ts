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
import {
  EligibilityResponse,
  eligibilityResponseResponse,
} from '../../../types/EligibilityResponse';
import { Error_ } from '../../../types/Error_';
import { GetMemberEligibilityRequest } from './requests';

export declare namespace EligibilityClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for Eligibility operations.
 * Provides methods to interact with Eligibility-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class EligibilityClient extends BaseService {
  protected getMemberEligibilityConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for getMemberEligibility.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetMemberEligibilityConfig(config: Partial<BaseClientOptions>): this {
    this.getMemberEligibilityConfig = config;
    return this;
  }

  /**
   *
   * @param {CustomerEduApi.GetMemberEligibilityRequest} request
   * @param {EligibilityClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<CustomerEduApi.EligibilityResponse>} - Member eligibility details
   *
   * @throws {@link CustomerEduApi.NotFoundError}
   * @throws {@link errors.CustomerEduApiError}
   * @throws {@link errors.CustomerEduApiTimeoutError}
   *
   * @example
   *     await client.eligibility.getMemberEligibility({
   *         memberId: "PCP-4471902"
   *     })
   */
  getMemberEligibility(
    request: CustomerEduApi.GetMemberEligibilityRequest,
    requestOptions?: EligibilityClient.RequestOptions,
  ): HttpResponsePromise<CustomerEduApi.EligibilityResponse> {
    return HttpResponsePromise.fromPromise(this.__getMemberEligibility(request, requestOptions));
  }
  private async __getMemberEligibility(
    request: CustomerEduApi.GetMemberEligibilityRequest,
    requestOptions?: EligibilityClient.RequestOptions,
  ): Promise<WithRawResponse<CustomerEduApi.EligibilityResponse>> {
    const resolvedConfig = this.getResolvedConfig(this.getMemberEligibilityConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/eligibility')
      .setRequestSchema(core.cast.identity<unknown>())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: eligibilityResponseResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([404])
      .addQueryParam({
        key: 'memberId',
        value: request.memberId,
      })
      .build();
    return this.client.callWithRawResponse<CustomerEduApi.EligibilityResponse>(_request);
  }
}
