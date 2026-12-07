# Reference

## Eligibility

<details><summary><code>client.eligibility.<a href="/src/api/resources/eligibility/client/Client.ts">getMemberEligibility</a>({ ...params }) -> CustomerEduApi.EligibilityResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.eligibility.getMemberEligibility({
  memberId: 'PCP-4471902',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `CustomerEduApi.GetMemberEligibilityRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `EligibilityClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## CoveragePolicies

<details><summary><code>client.coveragePolicies.<a href="/src/api/resources/coveragePolicies/client/Client.ts">getCoveragePolicy</a>({ ...params }) -> CustomerEduApi.CoveragePolicy</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

New in v2. Returns whether a procedure requires prior authorization and the coverage criteria used by the PA Triage Assistant to produce a triage recommendation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.coveragePolicies.getCoveragePolicy({
  procedureCode: '70551',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `CustomerEduApi.GetCoveragePolicyRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `CoveragePoliciesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## PriorAuthorizations

<details><summary><code>client.priorAuthorizations.<a href="/src/api/resources/priorAuthorizations/client/Client.ts">listPriorAuthorizations</a>({ ...params }) -> CustomerEduApi.PriorAuthorization[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.priorAuthorizations.listPriorAuthorizations({
  memberId: 'PCP-4471902',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `CustomerEduApi.ListPriorAuthorizationsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PriorAuthorizationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.priorAuthorizations.<a href="/src/api/resources/priorAuthorizations/client/Client.ts">createPriorAuthorization</a>({ ...params }) -> CustomerEduApi.PriorAuthorization</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.priorAuthorizations.createPriorAuthorization({
  memberId: 'PCP-4471902',
  procedureCode: '70551',
  diagnosisCode: 'G43.909',
  clinicalNotes:
    'Patient reports recurring migraines unresponsive to first-line treatment; requesting MRI brain w/o contrast.',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `CustomerEduApi.PriorAuthorizationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PriorAuthorizationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.priorAuthorizations.<a href="/src/api/resources/priorAuthorizations/client/Client.ts">getPriorAuthorization</a>({ ...params }) -> CustomerEduApi.PriorAuthorization</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.priorAuthorizations.getPriorAuthorization({
  paId: 'PA-00012345',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `CustomerEduApi.GetPriorAuthorizationRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `PriorAuthorizationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>
