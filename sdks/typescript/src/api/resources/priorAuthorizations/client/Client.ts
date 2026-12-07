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
import { PriorAuthorization, priorAuthorizationResponse } from '../../../types/PriorAuthorization';
import { GetPriorAuthorizationRequest, ListPriorAuthorizationsRequest } from './requests';
import {
  PriorAuthorizationRequest,
  priorAuthorizationRequestRequest,
} from '../types/PriorAuthorizationRequest';
import { Error_ } from '../../../types/Error_';

export declare namespace PriorAuthorizationsClient {
  export type Options = Partial<BaseClientOptions>;
  export interface RequestOptions extends BaseRequestOptions {}
}

/**
 * Client for PriorAuthorizations operations.
 * Provides methods to interact with PriorAuthorizations-related API endpoints.
 * All methods return promises and handle request/response serialization automatically.
 */
export class PriorAuthorizationsClient extends BaseService {
  protected listPriorAuthorizationsConfig?: Partial<BaseClientOptions>;

  protected createPriorAuthorizationConfig?: Partial<BaseClientOptions>;

  protected getPriorAuthorizationConfig?: Partial<BaseClientOptions>;

  /**
   * Sets method-level configuration for listPriorAuthorizations.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setListPriorAuthorizationsConfig(config: Partial<BaseClientOptions>): this {
    this.listPriorAuthorizationsConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for createPriorAuthorization.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setCreatePriorAuthorizationConfig(config: Partial<BaseClientOptions>): this {
    this.createPriorAuthorizationConfig = config;
    return this;
  }

  /**
   * Sets method-level configuration for getPriorAuthorization.
   * @param config - Partial configuration to override service-level defaults
   * @returns This service instance for method chaining
   */
  protected setGetPriorAuthorizationConfig(config: Partial<BaseClientOptions>): this {
    this.getPriorAuthorizationConfig = config;
    return this;
  }

  /**
   *
   * @param {CustomerEduApi.ListPriorAuthorizationsRequest} request
   * @param {PriorAuthorizationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<CustomerEduApi.PriorAuthorization[]>} - List of prior authorization requests
   *
   * @throws {@link errors.CustomerEduApiError}
   * @throws {@link errors.CustomerEduApiTimeoutError}
   *
   * @example
   *     await client.priorAuthorizations.listPriorAuthorizations()
   */
  listPriorAuthorizations(
    request: CustomerEduApi.ListPriorAuthorizationsRequest = {},
    requestOptions?: PriorAuthorizationsClient.RequestOptions,
  ): HttpResponsePromise<CustomerEduApi.PriorAuthorization[]> {
    return HttpResponsePromise.fromPromise(this.__listPriorAuthorizations(request, requestOptions));
  }
  private async __listPriorAuthorizations(
    request: CustomerEduApi.ListPriorAuthorizationsRequest = {},
    requestOptions?: PriorAuthorizationsClient.RequestOptions,
  ): Promise<WithRawResponse<CustomerEduApi.PriorAuthorization[]>> {
    const resolvedConfig = this.getResolvedConfig(
      this.listPriorAuthorizationsConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/prior-authorizations')
      .setRequestSchema(core.cast.identity<unknown>())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: core.cast.list(priorAuthorizationResponse),
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([])
      .addQueryParam({
        key: 'memberId',
        value: request.memberId,
      })
      .build();
    return this.client.callWithRawResponse<CustomerEduApi.PriorAuthorization[]>(_request);
  }

  /**
   *
   * @param {CustomerEduApi.PriorAuthorizationRequest} request
   * @param {PriorAuthorizationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<CustomerEduApi.PriorAuthorization>} - Prior authorization request created
   *
   * @throws {@link CustomerEduApi.BadRequestError}
   * @throws {@link errors.CustomerEduApiError}
   * @throws {@link errors.CustomerEduApiTimeoutError}
   *
   * @example
   *     await client.priorAuthorizations.createPriorAuthorization({
   *         memberId: "PCP-4471902",
   *         procedureCode: "70551",
   *         diagnosisCode: "G43.909"
   *     })
   */
  createPriorAuthorization(
    request: CustomerEduApi.PriorAuthorizationRequest,
    requestOptions?: PriorAuthorizationsClient.RequestOptions,
  ): HttpResponsePromise<CustomerEduApi.PriorAuthorization> {
    return HttpResponsePromise.fromPromise(
      this.__createPriorAuthorization(request, requestOptions),
    );
  }
  private async __createPriorAuthorization(
    request: CustomerEduApi.PriorAuthorizationRequest,
    requestOptions?: PriorAuthorizationsClient.RequestOptions,
  ): Promise<WithRawResponse<CustomerEduApi.PriorAuthorization>> {
    const resolvedConfig = this.getResolvedConfig(
      this.createPriorAuthorizationConfig,
      requestOptions,
    );
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('POST')
      .setPath('/prior-authorizations')
      .setRequestSchema(priorAuthorizationRequestRequest)
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: priorAuthorizationResponse,
        contentType: ContentType.Json,
        status: 201,
      })
      .setDeclaredErrorStatuses([400])
      .addHeaderParam({ key: 'Content-Type', value: 'application/json' })
      .addBody(request)
      .build();
    return this.client.callWithRawResponse<CustomerEduApi.PriorAuthorization>(_request);
  }

  /**
   *
   * @param {CustomerEduApi.GetPriorAuthorizationRequest} request
   * @param {PriorAuthorizationsClient.RequestOptions} [requestOptions] - Request-specific configuration.
   * @returns {HttpResponsePromise<CustomerEduApi.PriorAuthorization>} - Prior authorization details
   *
   * @throws {@link CustomerEduApi.NotFoundError}
   * @throws {@link errors.CustomerEduApiError}
   * @throws {@link errors.CustomerEduApiTimeoutError}
   *
   * @example
   *     await client.priorAuthorizations.getPriorAuthorization({
   *         paId: "PA-00012345"
   *     })
   */
  getPriorAuthorization(
    request: CustomerEduApi.GetPriorAuthorizationRequest,
    requestOptions?: PriorAuthorizationsClient.RequestOptions,
  ): HttpResponsePromise<CustomerEduApi.PriorAuthorization> {
    return HttpResponsePromise.fromPromise(this.__getPriorAuthorization(request, requestOptions));
  }
  private async __getPriorAuthorization(
    request: CustomerEduApi.GetPriorAuthorizationRequest,
    requestOptions?: PriorAuthorizationsClient.RequestOptions,
  ): Promise<WithRawResponse<CustomerEduApi.PriorAuthorization>> {
    const resolvedConfig = this.getResolvedConfig(this.getPriorAuthorizationConfig, requestOptions);
    const resolvedBaseUrl = await Supplier.get(
      resolvedConfig.baseUrl ?? resolvedConfig.environment,
    );
    const resolvedHeaders = await resolveHeaders(resolvedConfig.headers);
    const _request = new RequestBuilder()
      .setConfig({ ...resolvedConfig, headers: resolvedHeaders })
      .setBaseUrl(resolvedBaseUrl)
      .setMethod('GET')
      .setPath('/prior-authorizations/{paId}')
      .setRequestSchema(core.cast.identity<unknown>())
      .setRequestContentType(ContentType.Json)
      .addResponse({
        schema: priorAuthorizationResponse,
        contentType: ContentType.Json,
        status: 200,
      })
      .setDeclaredErrorStatuses([404])
      .addPathParam({
        key: 'paId',
        value: request.paId,
      })
      .build();
    return this.client.callWithRawResponse<CustomerEduApi.PriorAuthorization>(_request);
  }
}
