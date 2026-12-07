# Reference

> Source: [AmazonControlTowerClient](src/client.ts)

## Baselines

> Source: [Baselines](src/resources/baselines.ts)

<details>
<summary><code>disableBaseline(request?: Baselines.DisableBaselineRequestParams, options?: RequestOptions): ApiPromise&lt;DisableBaselineOutput, Baselines.DisableBaselineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disable an EnabledBaseline resource on the specified Target. This API starts an asynchronous operation to remove all resources deployed as part of the baseline enablement. The resource will vary depending on the enabled baseline. For usage examples, see the Amazon Web Services Control Tower User Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.baselines.disableBaseline();
  // TODO: Handle 'response' of type DisableBaselineOutput
} catch (err) {
  // TODO: Handle 'err' of type Baselines.DisableBaselineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.baselines.disableBaseline().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisableBaselineOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DisableBaselineRequest](src/models/disable-baseline-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.baselines.disableBaseline(request)`

- **OnSuccess**: <code>[DisableBaselineOutput](src/models/disable-baseline-output.ts)</code>
- **OnError**: throws <code>[Baselines.DisableBaselineError](src/resources/baselines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.baselines.disableBaseline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisableBaselineOutput, Baselines.DisableBaselineError&gt;</code>, with `result.value` of type <code>[DisableBaselineOutput](src/models/disable-baseline-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableBaseline(request?: Baselines.EnableBaselineRequestParams, options?: RequestOptions): ApiPromise&lt;EnableBaselineOutput, Baselines.EnableBaselineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enable (apply) a Baseline to a Target. This API starts an asynchronous operation to deploy resources specified by the Baseline to the specified Target. For usage examples, see the Amazon Web Services Control Tower User Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.baselines.enableBaseline();
  // TODO: Handle 'response' of type EnableBaselineOutput
} catch (err) {
  // TODO: Handle 'err' of type Baselines.EnableBaselineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.baselines.enableBaseline().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EnableBaselineOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EnableBaselineRequest](src/models/enable-baseline-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.baselines.enableBaseline(request)`

- **OnSuccess**: <code>[EnableBaselineOutput](src/models/enable-baseline-output.ts)</code>
- **OnError**: throws <code>[Baselines.EnableBaselineError](src/resources/baselines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.baselines.enableBaseline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EnableBaselineOutput, Baselines.EnableBaselineError&gt;</code>, with `result.value` of type <code>[EnableBaselineOutput](src/models/enable-baseline-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBaseline(request?: Baselines.GetBaselineRequestParams, options?: RequestOptions): ApiPromise&lt;GetBaselineOutput, Baselines.GetBaselineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve details about an existing Baseline resource by specifying its identifier. For usage examples, see the Amazon Web Services Control Tower User Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.baselines.getBaseline();
  // TODO: Handle 'response' of type GetBaselineOutput
} catch (err) {
  // TODO: Handle 'err' of type Baselines.GetBaselineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.baselines.getBaseline().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBaselineOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetBaselineRequest](src/models/get-baseline-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.baselines.getBaseline(request)`

- **OnSuccess**: <code>[GetBaselineOutput](src/models/get-baseline-output.ts)</code>
- **OnError**: throws <code>[Baselines.GetBaselineError](src/resources/baselines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.baselines.getBaseline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBaselineOutput, Baselines.GetBaselineError&gt;</code>, with `result.value` of type <code>[GetBaselineOutput](src/models/get-baseline-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getBaselineOperation(request?: Baselines.GetBaselineOperationRequestParams, options?: RequestOptions): ApiPromise&lt;GetBaselineOperationOutput, Baselines.GetBaselineOperationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details of an asynchronous baseline operation, as initiated by any of these APIs: EnableBaseline, DisableBaseline, UpdateEnabledBaseline, ResetEnabledBaseline. A status message is displayed in case of operation failure. For usage examples, see the Amazon Web Services Control Tower User Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.baselines.getBaselineOperation();
  // TODO: Handle 'response' of type GetBaselineOperationOutput
} catch (err) {
  // TODO: Handle 'err' of type Baselines.GetBaselineOperationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.baselines.getBaselineOperation().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetBaselineOperationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetBaselineOperationRequest](src/models/get-baseline-operation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.baselines.getBaselineOperation(request)`

- **OnSuccess**: <code>[GetBaselineOperationOutput](src/models/get-baseline-operation-output.ts)</code>
- **OnError**: throws <code>[Baselines.GetBaselineOperationError](src/resources/baselines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.baselines.getBaselineOperation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetBaselineOperationOutput, Baselines.GetBaselineOperationError&gt;</code>, with `result.value` of type <code>[GetBaselineOperationOutput](src/models/get-baseline-operation-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnabledBaseline(request?: Baselines.GetEnabledBaselineRequestParams, options?: RequestOptions): ApiPromise&lt;GetEnabledBaselineOutput, Baselines.GetEnabledBaselineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve details of an EnabledBaseline resource by specifying its identifier.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.baselines.getEnabledBaseline();
  // TODO: Handle 'response' of type GetEnabledBaselineOutput
} catch (err) {
  // TODO: Handle 'err' of type Baselines.GetEnabledBaselineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.baselines.getEnabledBaseline().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEnabledBaselineOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetEnabledBaselineRequest](src/models/get-enabled-baseline-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.baselines.getEnabledBaseline(request)`

- **OnSuccess**: <code>[GetEnabledBaselineOutput](src/models/get-enabled-baseline-output.ts)</code>
- **OnError**: throws <code>[Baselines.GetEnabledBaselineError](src/resources/baselines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.baselines.getEnabledBaseline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEnabledBaselineOutput, Baselines.GetEnabledBaselineError&gt;</code>, with `result.value` of type <code>[GetEnabledBaselineOutput](src/models/get-enabled-baseline-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBaselines(request?: Baselines.ListBaselinesRequestParams, options?: RequestOptions): ApiPromise&lt;ListBaselinesOutput, Baselines.ListBaselinesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a summary list of all available baselines. For usage examples, see the Amazon Web Services Control Tower User Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.baselines.listBaselines();
  // TODO: Handle 'response' of type ListBaselinesOutput
} catch (err) {
  // TODO: Handle 'err' of type Baselines.ListBaselinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.baselines.listBaselines().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBaselinesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListBaselinesRequest](src/models/list-baselines-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.baselines.listBaselines(request)`

- **OnSuccess**: <code>[ListBaselinesOutput](src/models/list-baselines-output.ts)</code>
- **OnError**: throws <code>[Baselines.ListBaselinesError](src/resources/baselines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.baselines.listBaselines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBaselinesOutput, Baselines.ListBaselinesError&gt;</code>, with `result.value` of type <code>[ListBaselinesOutput](src/models/list-baselines-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEnabledBaselines(request?: Baselines.ListEnabledBaselinesRequestParams, options?: RequestOptions): ApiPromise&lt;ListEnabledBaselinesOutput, Baselines.ListEnabledBaselinesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of summaries describing EnabledBaseline resources. You can filter the list by the corresponding Baseline or Target of the EnabledBaseline resources. For usage examples, see the Amazon Web Services Control Tower User Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.baselines.listEnabledBaselines();
  // TODO: Handle 'response' of type ListEnabledBaselinesOutput
} catch (err) {
  // TODO: Handle 'err' of type Baselines.ListEnabledBaselinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.baselines.listEnabledBaselines().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEnabledBaselinesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListEnabledBaselinesRequest](src/models/list-enabled-baselines-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.baselines.listEnabledBaselines(request)`

- **OnSuccess**: <code>[ListEnabledBaselinesOutput](src/models/list-enabled-baselines-output.ts)</code>
- **OnError**: throws <code>[Baselines.ListEnabledBaselinesError](src/resources/baselines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.baselines.listEnabledBaselines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEnabledBaselinesOutput, Baselines.ListEnabledBaselinesError&gt;</code>, with `result.value` of type <code>[ListEnabledBaselinesOutput](src/models/list-enabled-baselines-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetEnabledBaseline(request?: Baselines.ResetEnabledBaselineRequestParams, options?: RequestOptions): ApiPromise&lt;ResetEnabledBaselineOutput, Baselines.ResetEnabledBaselineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Re-enables an EnabledBaseline resource. For example, this API can re-apply the existing Baseline after a new member account is moved to the target OU. For usage examples, see the Amazon Web Services Control Tower User Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.baselines.resetEnabledBaseline();
  // TODO: Handle 'response' of type ResetEnabledBaselineOutput
} catch (err) {
  // TODO: Handle 'err' of type Baselines.ResetEnabledBaselineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.baselines.resetEnabledBaseline().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResetEnabledBaselineOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ResetEnabledBaselineRequest](src/models/reset-enabled-baseline-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.baselines.resetEnabledBaseline(request)`

- **OnSuccess**: <code>[ResetEnabledBaselineOutput](src/models/reset-enabled-baseline-output.ts)</code>
- **OnError**: throws <code>[Baselines.ResetEnabledBaselineError](src/resources/baselines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.baselines.resetEnabledBaseline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResetEnabledBaselineOutput, Baselines.ResetEnabledBaselineError&gt;</code>, with `result.value` of type <code>[ResetEnabledBaselineOutput](src/models/reset-enabled-baseline-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEnabledBaseline(request?: Baselines.UpdateEnabledBaselineRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateEnabledBaselineOutput, Baselines.UpdateEnabledBaselineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an EnabledBaseline resource's applied parameters or version. For usage examples, see the Amazon Web Services Control Tower User Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.baselines.updateEnabledBaseline();
  // TODO: Handle 'response' of type UpdateEnabledBaselineOutput
} catch (err) {
  // TODO: Handle 'err' of type Baselines.UpdateEnabledBaselineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.baselines.updateEnabledBaseline().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateEnabledBaselineOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateEnabledBaselineRequest](src/models/update-enabled-baseline-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.baselines.updateEnabledBaseline(request)`

- **OnSuccess**: <code>[UpdateEnabledBaselineOutput](src/models/update-enabled-baseline-output.ts)</code>
- **OnError**: throws <code>[Baselines.UpdateEnabledBaselineError](src/resources/baselines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.baselines.updateEnabledBaseline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateEnabledBaselineOutput, Baselines.UpdateEnabledBaselineError&gt;</code>, with `result.value` of type <code>[UpdateEnabledBaselineOutput](src/models/update-enabled-baseline-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Controls

> Source: [Controls](src/resources/controls.ts)

<details>
<summary><code>disableControl(request?: Controls.DisableControlRequestParams, options?: RequestOptions): ApiPromise&lt;DisableControlOutput, Controls.DisableControlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API call turns off a control. It starts an asynchronous operation that deletes Amazon Web Services resources on the specified organizational unit and the accounts it contains. The resources will vary according to the control that you specify. For usage examples, see the Controls Reference Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.disableControl();
  // TODO: Handle 'response' of type DisableControlOutput
} catch (err) {
  // TODO: Handle 'err' of type Controls.DisableControlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls.disableControl().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisableControlOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DisableControlRequest](src/models/disable-control-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.disableControl(request)`

- **OnSuccess**: <code>[DisableControlOutput](src/models/disable-control-output.ts)</code>
- **OnError**: throws <code>[Controls.DisableControlError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.disableControl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisableControlOutput, Controls.DisableControlError&gt;</code>, with `result.value` of type <code>[DisableControlOutput](src/models/disable-control-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableControl(request?: Controls.EnableControlRequestParams, options?: RequestOptions): ApiPromise&lt;EnableControlOutput, Controls.EnableControlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API call activates a control. It starts an asynchronous operation that creates Amazon Web Services resources on the specified organizational unit and the accounts it contains. The resources created will vary according to the control that you specify. For usage examples, see the Controls Reference Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.enableControl();
  // TODO: Handle 'response' of type EnableControlOutput
} catch (err) {
  // TODO: Handle 'err' of type Controls.EnableControlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls.enableControl().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EnableControlOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EnableControlRequest](src/models/enable-control-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.enableControl(request)`

- **OnSuccess**: <code>[EnableControlOutput](src/models/enable-control-output.ts)</code>
- **OnError**: throws <code>[Controls.EnableControlError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.enableControl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EnableControlOutput, Controls.EnableControlError&gt;</code>, with `result.value` of type <code>[EnableControlOutput](src/models/enable-control-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getControlOperation(request?: Controls.GetControlOperationRequest, options?: RequestOptions): ApiPromise&lt;GetControlOperationOutput, Controls.GetControlOperationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the status of a particular EnableControl or DisableControl operation. Displays a message in case of error. Details for an operation are available for 90 days. For usage examples, see the Controls Reference Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.getControlOperation();
  // TODO: Handle 'response' of type GetControlOperationOutput
} catch (err) {
  // TODO: Handle 'err' of type Controls.GetControlOperationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls.getControlOperation().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetControlOperationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DisableControlOutput](src/models/disable-control-output.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.getControlOperation(request)`

- **OnSuccess**: <code>[GetControlOperationOutput](src/models/get-control-operation-output.ts)</code>
- **OnError**: throws <code>[Controls.GetControlOperationError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.getControlOperation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetControlOperationOutput, Controls.GetControlOperationError&gt;</code>, with `result.value` of type <code>[GetControlOperationOutput](src/models/get-control-operation-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getEnabledControl(request?: Controls.GetEnabledControlRequestParams, options?: RequestOptions): ApiPromise&lt;GetEnabledControlOutput, Controls.GetEnabledControlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about an enabled control. For usage examples, see the Controls Reference Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.getEnabledControl();
  // TODO: Handle 'response' of type GetEnabledControlOutput
} catch (err) {
  // TODO: Handle 'err' of type Controls.GetEnabledControlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls.getEnabledControl().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEnabledControlOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetEnabledControlRequest](src/models/get-enabled-control-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.getEnabledControl(request)`

- **OnSuccess**: <code>[GetEnabledControlOutput](src/models/get-enabled-control-output.ts)</code>
- **OnError**: throws <code>[Controls.GetEnabledControlError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.getEnabledControl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEnabledControlOutput, Controls.GetEnabledControlError&gt;</code>, with `result.value` of type <code>[GetEnabledControlOutput](src/models/get-enabled-control-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listControlOperations(request?: Controls.ListControlOperationsRequestParams, options?: RequestOptions): ApiPromise&lt;ListControlOperationsOutput, Controls.ListControlOperationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides a list of operations in progress or queued. For usage examples, see ListControlOperation examples.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.listControlOperations();
  // TODO: Handle 'response' of type ListControlOperationsOutput
} catch (err) {
  // TODO: Handle 'err' of type Controls.ListControlOperationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls.listControlOperations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListControlOperationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListControlOperationsRequest](src/models/list-control-operations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.listControlOperations(request)`

- **OnSuccess**: <code>[ListControlOperationsOutput](src/models/list-control-operations-output.ts)</code>
- **OnError**: throws <code>[Controls.ListControlOperationsError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.listControlOperations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListControlOperationsOutput, Controls.ListControlOperationsError&gt;</code>, with `result.value` of type <code>[ListControlOperationsOutput](src/models/list-control-operations-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEnabledControls(request?: Controls.ListEnabledControlsRequestParams, options?: RequestOptions): ApiPromise&lt;ListEnabledControlsOutput, Controls.ListEnabledControlsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the controls enabled by Amazon Web Services Control Tower on the specified organizational unit and the accounts it contains. For usage examples, see the Controls Reference Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.listEnabledControls();
  // TODO: Handle 'response' of type ListEnabledControlsOutput
} catch (err) {
  // TODO: Handle 'err' of type Controls.ListEnabledControlsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls.listEnabledControls().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEnabledControlsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListEnabledControlsRequest](src/models/list-enabled-controls-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.listEnabledControls(request)`

- **OnSuccess**: <code>[ListEnabledControlsOutput](src/models/list-enabled-controls-output.ts)</code>
- **OnError**: throws <code>[Controls.ListEnabledControlsError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.listEnabledControls(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEnabledControlsOutput, Controls.ListEnabledControlsError&gt;</code>, with `result.value` of type <code>[ListEnabledControlsOutput](src/models/list-enabled-controls-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetEnabledControl(request?: Controls.ResetEnabledControlRequestParams, options?: RequestOptions): ApiPromise&lt;ResetEnabledControlOutput, Controls.ResetEnabledControlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resets an enabled control. Does not work for controls implemented with SCPs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.resetEnabledControl();
  // TODO: Handle 'response' of type ResetEnabledControlOutput
} catch (err) {
  // TODO: Handle 'err' of type Controls.ResetEnabledControlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls.resetEnabledControl().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResetEnabledControlOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ResetEnabledControlRequest](src/models/reset-enabled-control-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.resetEnabledControl(request)`

- **OnSuccess**: <code>[ResetEnabledControlOutput](src/models/reset-enabled-control-output.ts)</code>
- **OnError**: throws <code>[Controls.ResetEnabledControlError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.resetEnabledControl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResetEnabledControlOutput, Controls.ResetEnabledControlError&gt;</code>, with `result.value` of type <code>[ResetEnabledControlOutput](src/models/reset-enabled-control-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEnabledControl(request?: Controls.UpdateEnabledControlRequestParams, options?: RequestOptions): ApiPromise&lt;UpdateEnabledControlOutput, Controls.UpdateEnabledControlError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration of an already enabled control. If the enabled control shows an EnablementStatus of SUCCEEDED, supply parameters that are different from the currently configured parameters. Otherwise, Amazon Web Services Control Tower will not accept the request. If the enabled control shows an EnablementStatus of FAILED, Amazon Web Services Control Tower updates the control to match any valid parameters that you supply. If the DriftSummary status for the control shows as DRIFTED, you cannot call this API. Instead, you can update the control by calling the ResetEnabledControl API. Alternatively, you can call DisableControl and then call EnableControl again. Also, you can run an extending governance operation to repair drift. For usage examples, see the Controls Reference Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.controls.updateEnabledControl();
  // TODO: Handle 'response' of type UpdateEnabledControlOutput
} catch (err) {
  // TODO: Handle 'err' of type Controls.UpdateEnabledControlError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.controls.updateEnabledControl().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateEnabledControlOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateEnabledControlRequest](src/models/update-enabled-control-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.controls.updateEnabledControl(request)`

- **OnSuccess**: <code>[UpdateEnabledControlOutput](src/models/update-enabled-control-output.ts)</code>
- **OnError**: throws <code>[Controls.UpdateEnabledControlError](src/resources/controls.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.controls.updateEnabledControl(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateEnabledControlOutput, Controls.UpdateEnabledControlError&gt;</code>, with `result.value` of type <code>[UpdateEnabledControlOutput](src/models/update-enabled-control-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## LandingZones

> Source: [LandingZones](src/resources/landing-zones.ts)

<details>
<summary><code>createLandingZone(request?: LandingZones.CreateLandingZoneRequest, options?: RequestOptions): ApiPromise&lt;CreateLandingZoneOutput, LandingZones.CreateLandingZoneError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new landing zone. This API call starts an asynchronous operation that creates and configures a landing zone, based on the parameters specified in the manifest JSON file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.landingZones.createLandingZone();
  // TODO: Handle 'response' of type CreateLandingZoneOutput
} catch (err) {
  // TODO: Handle 'err' of type LandingZones.CreateLandingZoneError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.landingZones.createLandingZone().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateLandingZoneOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateLandingzoneRequest](src/models/create-landingzone-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.landingZones.createLandingZone(request)`

- **OnSuccess**: <code>[CreateLandingZoneOutput](src/models/create-landing-zone-output.ts)</code>
- **OnError**: throws <code>[LandingZones.CreateLandingZoneError](src/resources/landing-zones.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.landingZones.createLandingZone(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateLandingZoneOutput, LandingZones.CreateLandingZoneError&gt;</code>, with `result.value` of type <code>[CreateLandingZoneOutput](src/models/create-landing-zone-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLandingZone(request?: LandingZones.DeleteLandingZoneRequest, options?: RequestOptions): ApiPromise&lt;DeleteLandingZoneOutput, LandingZones.DeleteLandingZoneError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Decommissions a landing zone. This API call starts an asynchronous operation that deletes Amazon Web Services Control Tower resources deployed in accounts managed by Amazon Web Services Control Tower. Decommissioning a landing zone is a process with significant consequences, and it cannot be undone. We strongly recommend that you perform this decommissioning process only if you intend to stop using your landing zone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.landingZones.deleteLandingZone();
  // TODO: Handle 'response' of type DeleteLandingZoneOutput
} catch (err) {
  // TODO: Handle 'err' of type LandingZones.DeleteLandingZoneError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.landingZones.deleteLandingZone().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteLandingZoneOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteLandingzoneRequest](src/models/delete-landingzone-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.landingZones.deleteLandingZone(request)`

- **OnSuccess**: <code>[DeleteLandingZoneOutput](src/models/delete-landing-zone-output.ts)</code>
- **OnError**: throws <code>[LandingZones.DeleteLandingZoneError](src/resources/landing-zones.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.landingZones.deleteLandingZone(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteLandingZoneOutput, LandingZones.DeleteLandingZoneError&gt;</code>, with `result.value` of type <code>[DeleteLandingZoneOutput](src/models/delete-landing-zone-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLandingZone(request?: LandingZones.GetLandingZoneRequest, options?: RequestOptions): ApiPromise&lt;GetLandingZoneOutput, LandingZones.GetLandingZoneError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns details about the landing zone. Displays a message in case of error.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.landingZones.getLandingZone();
  // TODO: Handle 'response' of type GetLandingZoneOutput
} catch (err) {
  // TODO: Handle 'err' of type LandingZones.GetLandingZoneError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.landingZones.getLandingZone().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLandingZoneOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetLandingzoneRequest](src/models/get-landingzone-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.landingZones.getLandingZone(request)`

- **OnSuccess**: <code>[GetLandingZoneOutput](src/models/get-landing-zone-output.ts)</code>
- **OnError**: throws <code>[LandingZones.GetLandingZoneError](src/resources/landing-zones.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.landingZones.getLandingZone(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLandingZoneOutput, LandingZones.GetLandingZoneError&gt;</code>, with `result.value` of type <code>[GetLandingZoneOutput](src/models/get-landing-zone-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getLandingZoneOperation(request?: LandingZones.GetLandingZoneOperationRequest, options?: RequestOptions): ApiPromise&lt;GetLandingZoneOperationOutput, LandingZones.GetLandingZoneOperationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the status of the specified landing zone operation. Details for an operation are available for 90 days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.landingZones.getLandingZoneOperation();
  // TODO: Handle 'response' of type GetLandingZoneOperationOutput
} catch (err) {
  // TODO: Handle 'err' of type LandingZones.GetLandingZoneOperationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.landingZones.getLandingZoneOperation().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetLandingZoneOperationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[GetLandingzoneOperationRequest](src/models/get-landingzone-operation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.landingZones.getLandingZoneOperation(request)`

- **OnSuccess**: <code>[GetLandingZoneOperationOutput](src/models/get-landing-zone-operation-output.ts)</code>
- **OnError**: throws <code>[LandingZones.GetLandingZoneOperationError](src/resources/landing-zones.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.landingZones.getLandingZoneOperation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetLandingZoneOperationOutput, LandingZones.GetLandingZoneOperationError&gt;</code>, with `result.value` of type <code>[GetLandingZoneOperationOutput](src/models/get-landing-zone-operation-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLandingZoneOperations(request?: LandingZones.ListLandingZoneOperationsRequest, options?: RequestOptions): ApiPromise&lt;ListLandingZoneOperationsOutput, LandingZones.ListLandingZoneOperationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all landing zone operations from the past 90 days. Results are sorted by time, with the most recent operation first.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.landingZones.listLandingZoneOperations();
  // TODO: Handle 'response' of type ListLandingZoneOperationsOutput
} catch (err) {
  // TODO: Handle 'err' of type LandingZones.ListLandingZoneOperationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.landingZones.listLandingZoneOperations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLandingZoneOperationsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListLandingzoneOperationsRequest](src/models/list-landingzone-operations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.landingZones.listLandingZoneOperations(request)`

- **OnSuccess**: <code>[ListLandingZoneOperationsOutput](src/models/list-landing-zone-operations-output.ts)</code>
- **OnError**: throws <code>[LandingZones.ListLandingZoneOperationsError](src/resources/landing-zones.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.landingZones.listLandingZoneOperations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLandingZoneOperationsOutput, LandingZones.ListLandingZoneOperationsError&gt;</code>, with `result.value` of type <code>[ListLandingZoneOperationsOutput](src/models/list-landing-zone-operations-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLandingZones(request?: LandingZones.ListLandingZonesRequest, options?: RequestOptions): ApiPromise&lt;ListLandingZonesOutput, LandingZones.ListLandingZonesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the landing zone ARN for the landing zone deployed in your managed account. This API also creates an ARN for existing accounts that do not yet have a landing zone ARN. Returns one landing zone ARN.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.landingZones.listLandingZones();
  // TODO: Handle 'response' of type ListLandingZonesOutput
} catch (err) {
  // TODO: Handle 'err' of type LandingZones.ListLandingZonesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.landingZones.listLandingZones().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListLandingZonesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListLandingzonesRequest](src/models/list-landingzones-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.landingZones.listLandingZones(request)`

- **OnSuccess**: <code>[ListLandingZonesOutput](src/models/list-landing-zones-output.ts)</code>
- **OnError**: throws <code>[LandingZones.ListLandingZonesError](src/resources/landing-zones.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.landingZones.listLandingZones(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListLandingZonesOutput, LandingZones.ListLandingZonesError&gt;</code>, with `result.value` of type <code>[ListLandingZonesOutput](src/models/list-landing-zones-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetLandingZone(request?: LandingZones.ResetLandingZoneRequest, options?: RequestOptions): ApiPromise&lt;ResetLandingZoneOutput, LandingZones.ResetLandingZoneError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API call resets a landing zone. It starts an asynchronous operation that resets the landing zone to the parameters specified in the original configuration, which you specified in the manifest file. Nothing in the manifest file's original landing zone configuration is changed during the reset process, by default. This API is not the same as a rollback of a landing zone version, which is not a supported operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.landingZones.resetLandingZone();
  // TODO: Handle 'response' of type ResetLandingZoneOutput
} catch (err) {
  // TODO: Handle 'err' of type LandingZones.ResetLandingZoneError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.landingZones.resetLandingZone().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ResetLandingZoneOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ResetLandingzoneRequest](src/models/reset-landingzone-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.landingZones.resetLandingZone(request)`

- **OnSuccess**: <code>[ResetLandingZoneOutput](src/models/reset-landing-zone-output.ts)</code>
- **OnError**: throws <code>[LandingZones.ResetLandingZoneError](src/resources/landing-zones.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.landingZones.resetLandingZone(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ResetLandingZoneOutput, LandingZones.ResetLandingZoneError&gt;</code>, with `result.value` of type <code>[ResetLandingZoneOutput](src/models/reset-landing-zone-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateLandingZone(request?: LandingZones.UpdateLandingZoneRequest, options?: RequestOptions): ApiPromise&lt;UpdateLandingZoneOutput, LandingZones.UpdateLandingZoneError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

This API call updates the landing zone. It starts an asynchronous operation that updates the landing zone based on the new landing zone version, or on the changed parameters specified in the updated manifest file.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.landingZones.updateLandingZone();
  // TODO: Handle 'response' of type UpdateLandingZoneOutput
} catch (err) {
  // TODO: Handle 'err' of type LandingZones.UpdateLandingZoneError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.landingZones.updateLandingZone().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateLandingZoneOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateLandingzoneRequest](src/models/update-landingzone-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.landingZones.updateLandingZone(request)`

- **OnSuccess**: <code>[UpdateLandingZoneOutput](src/models/update-landing-zone-output.ts)</code>
- **OnError**: throws <code>[LandingZones.UpdateLandingZoneError](src/resources/landing-zones.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.landingZones.updateLandingZone(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateLandingZoneOutput, LandingZones.UpdateLandingZoneError&gt;</code>, with `result.value` of type <code>[UpdateLandingZoneOutput](src/models/update-landing-zone-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceOutput, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of tags associated with the resource. For usage examples, see the Controls Reference Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceOutput
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceOutput, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceOutput](src/models/list-tags-for-resource-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies tags to a resource. For usage examples, see the Controls Reference Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to be tagged. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from a resource. For usage examples, see the Controls Reference Guide .

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource. |
| <code>tagKeys</code> | <code>string[]</code> | Tag keys to be removed from the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonControlTowerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

