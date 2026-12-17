# AI-Assisted Sample Integration

## Overview

The repository includes AI-enabled sample implementations that combine browser-side embeddings or user prompts with remote AI services. The shared AI service module authenticates usage through a browser-derived visitor identifier and sends prompts to an Azure-hosted sample API.

This specification covers the repository integration pattern. It does not include server behavior or model internals hosted outside the repository.

## Goals

- Integrate AI capabilities into representative sample experiences.
- Generate a visitor identifier for usage correlation.
- Send prompts and optional file context to remote services.
- Support streaming, attachment, cancellation, and direct API examples where implemented.
- Provide graceful fallback responses for service failures.
- Support local embedding-based filtering for selected samples.

## Input Sources

- User prompts.
- Attached text or image files.
- System prompts supplied by samples.
- Abort controllers.
- Browser canvas fingerprint data.
- Local product descriptions and semantic metadata.
- External service responses.

## Exclusions

- AI server implementation.
- Model training or deployment.
- API key provisioning for hosted services.
- Guarantee of model response quality or availability.
- Compliance or privacy guarantees outside repository code.

## Components

- `src/common/ai-service.ts`.
- `src/common/cosine-similarity.ts`.
- `src/common/embedding-config.js`.
- AI sample implementations under `src/ai-*`.
- External Azure sample service endpoint.
- Hugging Face-style local transformer runtime where configured.

## Workflow

```text
Collect prompt and optional files
  --> Generate browser visitor identifier
  --> Build request payload
  --> Send request to an AI endpoint
  --> Parse response or error
  --> Remove insertion markers
  --> Return text or structured usage data
  --> Update the sample UI
```

For local semantic filtering, samples generate embeddings for query text and cached product descriptions, calculate cosine similarity, and filter entries above a sample-defined threshold.

## Processing Logic

- Fingerprinting creates a hidden canvas and derives a SHA-256 visitor value.
- Failure to obtain a canvas context or remove the temporary canvas returns a null identifier.
- Hosted AI requests send `visitorId`, messages, and optional file contents.
- Chat and assist-view responses may include model and usage metadata.
- Some samples pass an abort signal to support cancellation.
- Text and image files are encoded in request context.
- Binary files receive a text preview indicator rather than guaranteed text parsing.
- Remote responses remove `END_INSERTION` markers.
- Cosine similarity divides the dot product by vector magnitudes.
- Zero-magnitude vectors resolve to a similarity of zero.
- Local embedding inference is disabled from remote model retrieval and resolves a local model path.

## Validation Rules

- A remote request requires a usable visitor identifier for implementations that enforce it.
- HTTP non-success responses must be converted to an error message.
- Abort errors must return no response or a cancellation-specific result.
- Token-limit responses must not be presented as ordinary service success.
- Attachment readers must resolve text or image content before sending.
- Cosine similarity vectors must have comparable lengths for meaningful results.
- Similarity thresholds are sample-specific and not shared as a global policy.

## Output Structure

Host services may return:

- Plain response text.
- Structured response plus model and usage fields.
- Token-limit or moderation error text.
- Cancellation result.
- Local semantic result data used to update control data sources.

## Dependencies

- Azure-hosted AI sample service.
- Browser Canvas API and Web Crypto API.
- Fetch and FileReader APIs.
- Optional local transformer runtime.
- Syncfusion controls used in each sample.

## Error Handling

- Network failures show a fallback or local testing warning.
- Token-limit errors update banner state and expose the sample token header.
- Invalid AI responses fall back to a generic inability message.
- AbortController cancellation is handled as a null or silent result.
- HTTP errors use server error text when available.
- Missing canvas or crypto support prevents visitor creation.
- Local embedding initialization failures remain outside a verified repository fallback.

## Success Criteria

- Prompts reach the hosted service and yield displayed output.
- Attached files are included as text or base64 context according to file type.
- Cancellation and network errors produce predictable UI behavior.
- Token-limit state is visible rather than hidden.
- Local semantic samples rank products by cosine similarity and update control data.
