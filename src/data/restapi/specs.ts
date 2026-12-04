import type { RestApiSpecDoc } from '../../types/curriculum';

export const RESTAPI_SPEC_DOCS: RestApiSpecDoc[] = [
  {
    id: 'magic-store-openapi-3.1',
    filename: 'magic-store-openapi-3.1.yaml',
    standard: 'OpenAPI 3.1.0 + JSON Schema 2020-12',
    chapterRef: 'Ch. 9 & Ch. 10',
    title: 'Magic Items Store — Hợp Đồng OpenAPI 3.1.0 Chuẩn Production',
    summary:
      'Đặc tả OpenAPI 3.1.0 đầy đủ làm Single Source of Truth (SSOT) cho Magic Items Store: hỗ trợ server variables, query deepObject, đa examples phân biệt sản phẩm, OAuth2 fine-grained scopes, Async 202/303 + callbacks, components/$ref và lỗi chuẩn RFC 9457 Problem Details.',
    highlights: [
      'Tương thích 100% JSON Schema Draft 2020-12 (`type: ["string", "null"]`, `multipleOf: 0.01`, `readOnly: true`).',
      'Khai báo `filter` theo chuẩn `style: deepObject` + `explode: true` kết hợp Cursor Pagination ổn định O(1).',
      'Phân biệt logic `security` OAuth2 scopes (mảng = OR, nhiều scope cùng object = AND) và `security: []` cho endpoint công khai.',
      'Chuẩn hóa DDD Experience Endpoint `POST /checkout` + Long-running Async `202 Accepted` / `303 See Other` + OAS `callbacks`.',
      'Mọi mã lỗi `400/401/403/404/409/429` đều dùng `application/problem+json` theo RFC 9457 (không lạm dụng `default` mơ hồ).',
    ],
    language: 'yaml',
    content: `openapi: 3.1.0
jsonSchemaDialect: https://json-schema.org/draft/2020-12/schema
info:
  title: Magic Items Store API
  version: 2.1.0
  summary: Contract-first RESTful API for the Magic Items Store e-commerce platform
  description: |
    Single Source of Truth (SSOT) OpenAPI 3.1.0 contract serving Web, Mobile,
    Marketplace partners, and autonomous AI Agents.
    Follows Minimal API Surface (YAGNI), DDD Experience APIs, and RFC 9457 error handling.
  termsOfService: https://api.magicitems.store/legal/terms
  contact:
    name: Magic Store API Platform Team
    email: api-platform@magicitems.store
    url: https://developers.magicitems.store
  license:
    name: Apache 2.0
    identifier: Apache-2.0

servers:
  - url: https://{environment}.magicitems.store/api
    description: Environment-parameterized API Gateway endpoint
    variables:
      environment:
        default: api
        enum:
          - api
          - staging-api
          - sandbox-api

tags:
  - name: Products
    description: Catalog discovery with Minimal API Surface and cursor pagination
  - name: Checkout
    description: DDD Experience-based transactional checkout workflow
  - name: Brewing
    description: Long-running asynchronous potion brewing and status tracking

security:
  - magicOAuth2:
      - products:read

paths:
  /products:
    get:
      operationId: listProducts
      summary: List magical products using cursor pagination and deepObject filters
      tags:
        - Products
      security: []
      parameters:
        - $ref: '#/components/parameters/CursorParam'
        - $ref: '#/components/parameters/LimitParam'
        - name: filter
          in: query
          description: Structured filter serialized as filter[category]=wands&filter[rarity]=epic
          required: false
          style: deepObject
          explode: true
          schema:
            type: object
            additionalProperties: false
            properties:
              category:
                type: string
                enum: [wands, staves, potions, scrolls, artifacts]
              rarity:
                type: string
                enum: [common, rare, epic, legendary]
              max_price:
                type: number
                minimum: 0.01
                multipleOf: 0.01
      responses:
        '200':
          description: Paginated list of magical products using Minimal API Surface
          headers:
            X-RateLimit-Limit:
              description: Requests allowed per minute for the active SLA plan
              schema:
                type: integer
            X-RateLimit-Remaining:
              description: Remaining requests in the current rate-limit window
              schema:
                type: integer
          content:
            application/json:
              schema:
                type: object
                required: [items, pagination]
                properties:
                  items:
                    type: array
                    items:
                      $ref: '#/components/schemas/ProductSummary'
                  pagination:
                    $ref: '#/components/schemas/CursorPagination'
              examples:
                wandAndStaffCatalog:
                  summary: Distinct items — Wand vs. Staff of Fireballs
                  value:
                    items:
                      - id: prod_wand_001
                        sku: WND-FIRE-01
                        name: Wand of Fireballs
                        category: wands
                        price: 49.99
                        currency: USD
                        url: https://api.magicitems.store/api/products/prod_wand_001
                      - id: prod_staff_002
                        sku: STF-FIRE-09
                        name: Staff of Fireballs
                        category: staves
                        price: 189.50
                        currency: USD
                        url: https://api.magicitems.store/api/products/prod_staff_002
                    pagination:
                      next_cursor: eyJpZCI6InByb2Rfc3RhZmZfMDAyIn0=
                      has_more: true
        '400':
          $ref: '#/components/responses/BadRequestProblem'
        '429':
          $ref: '#/components/responses/RateLimitProblem'

    post:
      operationId: createProduct
      summary: Register a new magical item in the store catalog
      tags:
        - Products
      security:
        - magicOAuth2:
            - products:write
            - catalog:admin
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ProductCreateInput'
            examples:
              wandOfFireballs:
                summary: One-handed Wand of Fireballs (compact, 7 charges)
                value:
                  sku: WND-FIRE-01
                  name: Wand of Fireballs
                  category: wands
                  rarity: rare
                  price: 49.99
                  currency: USD
                  enchantment_note: Lightweight elm core; max 7 charges/day
              staffOfFireballs:
                summary: Two-handed Staff of Fireballs (heavy, 20 charges)
                value:
                  sku: STF-FIRE-09
                  name: Staff of Fireballs
                  category: staves
                  rarity: epic
                  price: 189.50
                  currency: USD
                  enchantment_note: Obsidian-tipped oak staff; requires Archmage tier
      responses:
        '201':
          description: Product created successfully
          headers:
            Location:
              description: Canonical URI of the created product
              schema:
                type: string
                format: uri
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ProductSummary'
        '400':
          $ref: '#/components/responses/BadRequestProblem'
        '401':
          $ref: '#/components/responses/UnauthorizedProblem'
        '403':
          $ref: '#/components/responses/ForbiddenProblem'

  /checkout:
    post:
      operationId: executeCheckout
      summary: Execute atomic DDD Experience-based checkout in a single call
      description: |
        Replaces fragile multi-step CRUD round-trips (/cart/add -> /shipping/cost ->
        /discount/apply -> /payment/process) with one transactional business workflow.
      tags:
        - Checkout
      security:
        - magicOAuth2:
            - checkout:execute
            - orders:write
      parameters:
        - name: Idempotency-Key
          in: header
          required: true
          description: Client-generated UUID preventing duplicate payment charges on retries
          schema:
            type: string
            format: uuid
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/CheckoutRequest'
      responses:
        '201':
          description: Order created and payment authorized atomically
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/OrderReceipt'
        '400':
          $ref: '#/components/responses/BadRequestProblem'
        '409':
          $ref: '#/components/responses/OutOfStockProblem'
        '429':
          $ref: '#/components/responses/RateLimitProblem'

  /orders/{order_id}/brew:
    post:
      operationId: startPotionBrewing
      summary: Start asynchronous custom potion brewing job
      tags:
        - Brewing
      security:
        - magicOAuth2:
            - orders:write
      parameters:
        - $ref: '#/components/parameters/OrderIdParam'
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [formula_code]
              properties:
                formula_code:
                  type: string
                  pattern: '^[A-Z]{3}-[0-9]{4}$'
                callback_url:
                  type: string
                  format: uri
                  description: Optional HTTPS webhook notified when brewing completes
      callbacks:
        brewingCompleted:
          '{$request.body#/callback_url}':
            post:
              summary: Push notification delivered when potion reaches ready state
              requestBody:
                required: true
                content:
                  application/json:
                    schema:
                      type: object
                      required: [event_id, order_id, status, completed_at]
                      properties:
                        event_id:
                          type: string
                        order_id:
                          type: string
                        status:
                          type: string
                          enum: [ready, failed]
                        completed_at:
                          type: string
                          format: date-time
              responses:
                '200':
                  description: Callback acknowledged by consumer
      responses:
        '202':
          description: Brewing job accepted for asynchronous execution
          headers:
            Location:
              description: Status polling URI
              schema:
                type: string
                format: uri
            Retry-After:
              description: Suggested seconds before next status poll
              schema:
                type: integer
                example: 15
          content:
            application/json:
              schema:
                type: object
                required: [job_id, status, status_url]
                properties:
                  job_id:
                    type: string
                  status:
                    type: string
                    enum: [brewing]
                  status_url:
                    type: string
                    format: uri
        '400':
          $ref: '#/components/responses/BadRequestProblem'

  /orders/{order_id}/status:
    get:
      operationId: getBrewingStatus
      summary: Poll asynchronous brewing status (202 while running, 303 when ready)
      tags:
        - Brewing
      parameters:
        - $ref: '#/components/parameters/OrderIdParam'
      responses:
        '202':
          description: Potion is still brewing
          headers:
            Retry-After:
              schema:
                type: integer
                example: 10
          content:
            application/json:
              schema:
                type: object
                properties:
                  status:
                    type: string
                    const: brewing
                  progress_percent:
                    type: integer
                    minimum: 0
                    maximum: 99
        '303':
          description: Brewing complete; follow Location header to the final order resource
          headers:
            Location:
              description: Canonical URI of the completed potion order
              schema:
                type: string
                format: uri

components:
  securitySchemes:
    magicOAuth2:
      type: oauth2
      description: OAuth 2.0 Authorization Code & Client Credentials with fine-grained scopes
      flows:
        authorizationCode:
          authorizationUrl: https://auth.magicitems.store/oauth2/authorize
          tokenUrl: https://auth.magicitems.store/oauth2/token
          scopes:
            products:read: Read public and partner product catalog
            products:write: Create or update magical catalog items
            catalog:admin: Manage pricing and deprecation metadata
            checkout:execute: Execute customer checkout transactions
            orders:write: Manage customer orders and async brewing jobs

  parameters:
    CursorParam:
      name: cursor
      in: query
      required: false
      description: Opaque base64 cursor returned by the previous page
      schema:
        type: string
        maxLength: 256
    LimitParam:
      name: limit
      in: query
      required: false
      description: Maximum items per page
      schema:
        type: integer
        minimum: 1
        maximum: 100
        default: 20
    OrderIdParam:
      name: order_id
      in: path
      required: true
      schema:
        type: string
        pattern: '^ord_[a-zA-Z0-9]{6,24}$'

  schemas:
    ProductSummary:
      type: object
      description: Minimal API Surface representation (YAGNI — no internal stock/supplier leaks)
      required: [id, sku, name, category, price, currency, url]
      additionalProperties: false
      properties:
        id:
          type: string
          readOnly: true
        sku:
          type: string
          pattern: '^[A-Z]{3}-[A-Z0-9]{2,8}-[0-9]{2}$'
        name:
          type: string
          minLength: 3
          maxLength: 120
        category:
          type: string
          enum: [wands, staves, potions, scrolls, artifacts]
        price:
          type: number
          minimum: 0.01
          multipleOf: 0.01
        currency:
          type: string
          enum: [USD, EUR, GBP]
        url:
          type: string
          format: uri
          readOnly: true

    ProductCreateInput:
      type: object
      required: [sku, name, category, rarity, price, currency]
      additionalProperties: false
      properties:
        sku:
          type: string
          pattern: '^[A-Z]{3}-[A-Z0-9]{2,8}-[0-9]{2}$'
        name:
          type: string
          minLength: 3
          maxLength: 120
        category:
          type: string
          enum: [wands, staves, potions, scrolls, artifacts]
        rarity:
          type: string
          enum: [common, rare, epic, legendary]
        price:
          type: number
          minimum: 0.01
          multipleOf: 0.01
        currency:
          type: string
          enum: [USD, EUR, GBP]
        enchantment_note:
          type:
            - string
            - 'null'
          maxLength: 300

    CheckoutRequest:
      type: object
      required: [items, shipping_address, payment_method_token]
      additionalProperties: false
      properties:
        items:
          type: array
          minItems: 1
          maxItems: 25
          items:
            type: object
            required: [product_id, quantity]
            properties:
              product_id:
                type: string
              quantity:
                type: integer
                minimum: 1
                maximum: 10
        coupon_code:
          type:
            - string
            - 'null'
          maxLength: 32
        shipping_address:
          type: object
          required: [line1, city, country_code, postal_code]
          properties:
            line1:
              type: string
            city:
              type: string
            country_code:
              type: string
              pattern: '^[A-Z]{2}$'
            postal_code:
              type: string
        payment_method_token:
          type: string
          minLength: 10

    OrderReceipt:
      type: object
      required: [order_id, status, total_amount, currency, created_at]
      properties:
        order_id:
          type: string
          readOnly: true
        status:
          type: string
          enum: [confirmed, brewing, ready, shipped]
        total_amount:
          type: number
          multipleOf: 0.01
        currency:
          type: string
        created_at:
          type: string
          format: date-time
          readOnly: true

    CursorPagination:
      type: object
      required: [next_cursor, has_more]
      properties:
        next_cursor:
          type:
            - string
            - 'null'
        has_more:
          type: boolean

    Problem:
      type: object
      description: RFC 9457 Problem Details for HTTP APIs
      required: [type, title, status]
      properties:
        type:
          type: string
          format: uri
        title:
          type: string
        status:
          type: integer
          minimum: 400
          maximum: 599
        detail:
          type: string
        instance:
          type: string
          format: uri

  responses:
    BadRequestProblem:
      description: Request validation error (RFC 9457)
      content:
        application/problem+json:
          schema:
            $ref: '#/components/schemas/Problem'
    UnauthorizedProblem:
      description: Missing or invalid OAuth2 access token (RFC 9457)
      content:
        application/problem+json:
          schema:
            $ref: '#/components/schemas/Problem'
    ForbiddenProblem:
      description: Insufficient OAuth2 scopes or ownership check failed (RFC 9457)
      content:
        application/problem+json:
          schema:
            $ref: '#/components/schemas/Problem'
    OutOfStockProblem:
      description: Business rule conflict — requested item quantity exceeds available stock (RFC 9457)
      content:
        application/problem+json:
          schema:
            allOf:
              - $ref: '#/components/schemas/Problem'
              - type: object
                properties:
                  product_id:
                    type: string
                  available_quantity:
                    type: integer
    RateLimitProblem:
      description: SLA rate limit or quota exceeded (RFC 9457)
      headers:
        Retry-After:
          schema:
            type: integer
      content:
        application/problem+json:
          schema:
            $ref: '#/components/schemas/Problem'`,
  },
  {
    id: 'account-service-asyncapi-3.0',
    filename: 'account-service-asyncapi-3.0.yaml',
    standard: 'AsyncAPI 3.0.0',
    chapterRef: 'Ch. 5',
    title: 'Account Service — Hợp Đồng Sự Kiện AsyncAPI 3.0.0',
    summary:
      'Đặc tả AsyncAPI 3.0.0 cho kiến trúc Event-Driven (EDA) minh họa trong Chương 5: tách bạch rõ `channels` (kênh truyền tin) khỏi `operations` (`send`/`receive`), định nghĩa `messages`, `correlationId` và cấu hình Dead Letter Queue (DLQ) chống mất sự kiện.',
    highlights: [
      'Chuẩn AsyncAPI 3.0.0 mới nhất (Samir Amzani — đồng tác giả sách là thành viên TSC AsyncAPI).',
      'Tách biệt `channels` (địa chỉ Kafka/AMQP topic) với `operations` (`action: send | receive`) để tái sử dụng kênh sạch sẽ.',
      'Định nghĩa `headers` có `correlationId` cho distributed tracing và `x-dlq-channel` xử lý poison messages.',
      'Phối hợp hoàn hảo trong kiến trúc lai (Mixing Styles): REST xử lý checkout, AsyncAPI/EDA phát sự kiện đăng ký & cập nhật trạng thái đơn.',
    ],
    language: 'yaml',
    content: `asyncapi: 3.0.0
info:
  title: Account Service — Event-Driven API
  version: 1.2.0
  description: |
    Event-driven contract for the Magic Items Store Account Service (Chapter 5).
    Publishes customer onboarding events and consumes order status notifications
    asynchronously without blocking client-facing REST APIs.
  contact:
    name: Event Architecture Guild
    email: events@magicitems.store
  license:
    name: Apache 2.0
    url: https://www.apache.org/licenses/LICENSE-2.0

defaultContentType: application/json

servers:
  productionKafka:
    host: broker.magicitems.store:9093
    protocol: kafka-secure
    description: Production Apache Kafka cluster with mTLS authentication
  stagingBroker:
    host: staging-broker.magicitems.store:9092
    protocol: kafka
    description: Staging Kafka broker for contract & DLQ integration tests

channels:
  userSignedup:
    address: account.user.signedup.v1
    title: User Signed Up Channel
    description: Emitted whenever a new wizard or merchant registers an account.
    messages:
      userSignedupMessage:
        $ref: '#/components/messages/UserSignedup'

  accountVerified:
    address: account.user.verified.v1
    title: Account Verified Channel
    description: Emitted after email/OIDC identity verification succeeds.
    messages:
      accountVerifiedMessage:
        $ref: '#/components/messages/AccountVerified'

  accountEventsDlq:
    address: account.events.dlq.v1
    title: Account Events Dead Letter Queue
    description: Captures unprocessable messages after 3 exponential-backoff retries.
    messages:
      deadLetterEvent:
        $ref: '#/components/messages/DeadLetterEnvelope'

operations:
  sendUserSignedup:
    action: send
    channel:
      $ref: '#/components/channels/userSignedup'
    summary: Publish userSignedup event after account persistence commits
    tags:
      - name: onboarding
    messages:
      - $ref: '#/components/channels/userSignedup/messages/userSignedupMessage'

  receiveUserSignedup:
    action: receive
    channel:
      $ref: '#/components/channels/userSignedup'
    summary: Consume userSignedup event to trigger welcome email and loyalty wallet setup
    reply:
      channel:
        $ref: '#/components/channels/accountVerified'
      messages:
        - $ref: '#/components/channels/accountVerified/messages/accountVerifiedMessage'

  sendToDeadLetterQueue:
    action: send
    channel:
      $ref: '#/components/channels/accountEventsDlq'
    summary: Route failed consumer payloads to DLQ with error diagnostics
    messages:
      - $ref: '#/components/channels/accountEventsDlq/messages/deadLetterEvent'

components:
  channels:
    userSignedup:
      $ref: '#/channels/userSignedup'
    accountVerified:
      $ref: '#/channels/accountVerified'
    accountEventsDlq:
      $ref: '#/channels/accountEventsDlq'

  messages:
    UserSignedup:
      name: UserSignedup
      title: User Signed Up Event
      summary: Payload notifying downstream services that a new user registered
      contentType: application/json
      correlationId:
        description: Distributed tracing ID propagated from API Gateway
        location: '$message.header#/correlation_id'
      headers:
        $ref: '#/components/schemas/EventHeaders'
      payload:
        $ref: '#/components/schemas/UserSignedupPayload'

    AccountVerified:
      name: AccountVerified
      title: Account Verified Event
      contentType: application/json
      correlationId:
        location: '$message.header#/correlation_id'
      headers:
        $ref: '#/components/schemas/EventHeaders'
      payload:
        type: object
        required: [account_id, verified_at, tier]
        additionalProperties: false
        properties:
          account_id:
            type: string
            format: uuid
          verified_at:
            type: string
            format: date-time
          tier:
            type: string
            enum: [apprentice, wizard, archmage]

    DeadLetterEnvelope:
      name: DeadLetterEnvelope
      title: Dead Letter Queue Envelope
      contentType: application/json
      payload:
        type: object
        required: [original_topic, failure_reason, retry_count, failed_at, raw_payload]
        properties:
          original_topic:
            type: string
          failure_reason:
            type: string
          retry_count:
            type: integer
            minimum: 1
          failed_at:
            type: string
            format: date-time
          raw_payload:
            type: string

  schemas:
    EventHeaders:
      type: object
      required: [correlation_id, event_version, produced_at]
      properties:
        correlation_id:
          type: string
          format: uuid
        event_version:
          type: string
          example: '1.0'
        produced_at:
          type: string
          format: date-time
        source_service:
          type: string
          default: account-service

    UserSignedupPayload:
      type: object
      required: [account_id, display_name, email, registered_at]
      additionalProperties: false
      properties:
        account_id:
          type: string
          format: uuid
          description: Immutable Entity ID within the Account Bounded Context
        display_name:
          type: string
          minLength: 2
          maxLength: 80
        email:
          type: string
          format: email
        marketing_opt_in:
          type: boolean
          default: false
        registered_at:
          type: string
          format: date-time`,
  },
  {
    id: 'magic-store-sla4oai-1.0',
    filename: 'magic-store-sla4oai-1.0.yaml',
    standard: 'SLA4OAI 1.0.0',
    chapterRef: 'Ch. 8',
    title: 'Magic Items Store — Cam Kết Kinh Doanh & Gói Cước SLA4OAI 1.0.0',
    summary:
      'Đặc tả SLA4OAI 1.0.0 gắn liền với OpenAPI Contract để mã hóa cam kết kinh doanh (Business Commitments): phân tách rõ gói `base`, `free` và `pro`, rạch ròi giữa Rate Limit (req/phút) và Quota (req/ngày), độ sẵn sàng Uptime và hành vi trả về `429 Too Many Requests`.',
    highlights: [
      'Phân biệt sắc nét Rate Limit (bảo vệ tải tức thời theo giây/phút) với Quota (hạn mức tiêu thụ theo ngày/tháng).',
      'Khai báo tường minh 3 gói `base`, `free` ($0) và `pro` ($49/tháng) gắn trực tiếp với từng path trong OpenAPI.',
      'Cam kết định lượng SLO (`availability >= 99.9%`, `latency_p95 <= 300ms`) và cơ chế trả `429` kèm `Retry-After`.',
      'Sẵn sàng tự động đồng bộ cấu hình Rate Limiting & Billing lên API Gateway từ Central API Design Repo.',
    ],
    language: 'yaml',
    content: `sla: 1.0.0
context:
  id: magic-items-store-sla-2025
  type: plans
  api: ./magic-store-openapi-3.1.yaml
  provider: Magic Items Store Platform Ltd.
  validity:
    effectiveDate: '2025-09-01T00:00:00Z'
    expirationDate: '2026-09-01T00:00:00Z'

metrics:
  requests:
    type: integer
    format: int64
    description: Total HTTP API requests counted at the API Gateway
  latency_p95_ms:
    type: number
    description: 95th percentile gateway-to-origin response latency in milliseconds
  uptime_percent:
    type: number
    description: Monthly successful non-5xx availability percentage

plans:
  base:
    description: Baseline shared operational defaults inherited by commercial tiers
    availability: 'R/00:00:00Z/23:59:59Z'
    configuration:
      errorResponseStatus: 429
      errorContentType: application/problem+json
      retryAfterHeader: true
    rates:
      /products:
        get:
          requests:
            - max: 10
              period: minute
      /checkout:
        post:
          requests:
            - max: 5
              period: minute

  free:
    description: Apprentice Sandbox & Evaluation Tier (optimized for Time to Hello World)
    pricing:
      cost: 0
      currency: USD
      billing: monthly
    rates:
      /products:
        get:
          requests:
            - max: 15
              period: minute
      /checkout:
        post:
          requests:
            - max: 5
              period: minute
    quotas:
      /products:
        get:
          requests:
            - max: 1000
              period: day
      /checkout:
        post:
          requests:
            - max: 100
              period: day
    guarantees:
      - scope: global
        of:
          - objective: uptime_percent >= 99.0
            window: monthly
          - objective: latency_p95_ms <= 800
            window: daily

  pro:
    description: Wizard Production Tier for commercial storefronts and AI shopping agents
    pricing:
      cost: 49
      currency: USD
      billing: monthly
    rates:
      /products:
        get:
          requests:
            - max: 300
              period: minute
      /checkout:
        post:
          requests:
            - max: 120
              period: minute
      /orders/{order_id}/brew:
        post:
          requests:
            - max: 60
              period: minute
    quotas:
      /products:
        get:
          requests:
            - max: 100000
              period: day
      /checkout:
        post:
          requests:
            - max: 25000
              period: day
    guarantees:
      - scope: global
        of:
          - objective: uptime_percent >= 99.9
            window: monthly
          - objective: latency_p95_ms <= 300
            window: daily
        penalties:
          - over:
              uptime_percent:
                min: 99.0
                max: 99.89
            compensation: '10% monthly invoice credit'`,
  },
  {
    id: 'rfc9457-problem-catalog',
    filename: 'rfc9457-problem-catalog.json',
    standard: 'RFC 9457 (Problem Details)',
    chapterRef: 'Ch. 10 & Ch. 13',
    title: 'Bộ Mã Lỗi Chuẩn RFC 9457 (application/problem+json)',
    summary:
      'Danh mục 5 mẫu phản hồi lỗi thực chiến theo chuẩn RFC 9457 (kế nhiệm RFC 7807) giúp cả lập trình viên lúc 2 giờ sáng lẫn AI Agent đọc hiểu ngay nguyên nhân gốc và cách tự phục hồi: 400 Validation, 403 Scope/BOLA, 409 OutOfStock, 429 Rate Limit và 410 Gone sau Sunset.',
    highlights: [
      'Luôn trả về Content-Type `application/problem+json` với 5 trường lõi: `type`, `title`, `status`, `detail`, `instance`.',
      'Mở rộng linh hoạt bằng Domain Extension Members (`errors[]`, `available_quantity`, `retry_after_seconds`, `replacement_url`).',
      'Không rò rỉ stack trace nội bộ nhưng đủ ngữ cảnh hành động cho client và tuân thủ OWASP API Security.',
      'Kết nối trực tiếp với Ch.13: mã `410 Gone` sau thời gian ân hạn 6 tháng khi khai tử `/catalog` sang `/products`.',
    ],
    language: 'json',
    content: `{
  "media_type": "application/problem+json",
  "specification": "RFC 9457 — Problem Details for HTTP APIs",
  "catalog": [
    {
      "code": "400_VALIDATION_ERROR",
      "http_headers": {
        "Content-Type": "application/problem+json"
      },
      "body": {
        "type": "https://api.magicitems.store/problems/validation-error",
        "title": "Your checkout request parameters didn't validate.",
        "status": 400,
        "detail": "Two fields failed JSON Schema 2020-12 validation rules.",
        "instance": "/checkout/req_01J8X9K2M4",
        "errors": [
          {
            "pointer": "/items/0/quantity",
            "reason": "must be <= 10 (anti-scalper aggregate invariant)"
          },
          {
            "pointer": "/shipping_address/country_code",
            "reason": "must match ISO 3166-1 alpha-2 pattern ^[A-Z]{2}$"
          }
        ]
      }
    },
    {
      "code": "403_INSUFFICIENT_SCOPE",
      "http_headers": {
        "Content-Type": "application/problem+json"
      },
      "body": {
        "type": "https://api.magicitems.store/problems/insufficient-scope",
        "title": "Insufficient OAuth2 scopes for this operation.",
        "status": 403,
        "detail": "Creating catalog products requires both 'products:write' and 'catalog:admin' scopes.",
        "instance": "/products",
        "required_scopes": [
          "products:write",
          "catalog:admin"
        ],
        "granted_scopes": [
          "products:read"
        ]
      }
    },
    {
      "code": "409_OUT_OF_STOCK",
      "http_headers": {
        "Content-Type": "application/problem+json"
      },
      "body": {
        "type": "https://api.magicitems.store/problems/out-of-stock",
        "title": "Requested magical item is out of stock.",
        "status": 409,
        "detail": "You requested 5 units of 'Wand of Fireballs', but only 2 remain in inventory.",
        "instance": "/checkout/req_01J8X9P7Q1",
        "product_id": "prod_wand_001",
        "requested_quantity": 5,
        "available_quantity": 2,
        "restock_eta": "2025-10-03T08:00:00Z"
      }
    },
    {
      "code": "429_RATE_LIMIT_EXCEEDED",
      "http_headers": {
        "Content-Type": "application/problem+json",
        "Retry-After": "42",
        "X-RateLimit-Limit": "15",
        "X-RateLimit-Remaining": "0"
      },
      "body": {
        "type": "https://api.magicitems.store/problems/rate-limit-exceeded",
        "title": "Rate limit exceeded for your SLA plan.",
        "status": 429,
        "detail": "The 'free' plan allows 15 requests/minute on GET /products. Retry after 42 seconds or upgrade to 'pro'.",
        "instance": "/products?filter[category]=wands",
        "plan": "free",
        "limit": 15,
        "window": "1m",
        "retry_after_seconds": 42,
        "upgrade_url": "https://developers.magicitems.store/plans"
      }
    },
    {
      "code": "410_ENDPOINT_SUNSET_GONE",
      "http_headers": {
        "Content-Type": "application/problem+json",
        "Deprecation": "true",
        "Sunset": "Wed, 01 Oct 2025 00:00:00 GMT",
        "Link": "<https://api.magicitems.store/api/products>; rel=\\"successor-version\\", <https://developers.magicitems.store/migrations/catalog-to-products>; rel=\\"sunset\\""
      },
      "body": {
        "type": "https://api.magicitems.store/problems/endpoint-retired",
        "title": "The legacy /catalog endpoint has been permanently retired.",
        "status": 410,
        "detail": "Following the 6-month deprecation notice, /catalog was sunset on 2025-10-01. Migrate all requests to /products.",
        "instance": "/catalog",
        "sunset_date": "2025-10-01T00:00:00Z",
        "replacement_url": "https://api.magicitems.store/api/products",
        "migration_guide": "https://developers.magicitems.store/migrations/catalog-to-products"
      }
    }
  ]
}`,
  },
  {
    id: 'ai-navigable-hal-forms',
    filename: 'ai-navigable-hal-forms.json',
    standard: 'HAL-FORMS + AI-Navigable Hypermedia',
    chapterRef: 'Ch. 12',
    title: 'AI-Navigable HAL-FORMS Response (Trạng Thái brewing → ready)',
    summary:
      'Phản hồi Hypermedia cấp độ RMM Level 3 thiết kế đồng thời cho Human Developers và Autonomous AI Agents (LLMs): kết hợp IANA Link Relations (`_links`), hành động nhạy ngữ cảnh (`_actions` có `available`/`reason`), biểu mẫu tự mô tả (`_templates` HAL-FORMS) và Progressive Disclosure tránh phình context window.',
    highlights: [
      'Phản ánh trực tiếp State Machine nghiệp vụ: trạng thái `brewing` chỉ mở các chuyển trạng thái hợp lệ sang `ready` hoặc `cancelled`.',
      'Khối `_actions` giải thích rõ vì sao `ship-order` đang bị khóa (`available: false`, `reason`), giúp AI Agent không gọi nhầm.',
      'Khối `_templates` (HAL-FORMS) khai báo tường minh HTTP `method`, `contentType`, `target` và schema từng `property` để LLM tự điền payload hợp lệ.',
      'Áp dụng Progressive Disclosure: chỉ nhúng tóm tắt tối thiểu trong `_embedded` và dẫn link `/schema` + `/items/{id}` khi agent cần đào sâu.',
    ],
    language: 'json',
    content: `{
  "order_id": "ord_98765",
  "state": "brewing",
  "allowed_transitions": [
    "ready",
    "cancelled"
  ],
  "estimated_ready_at": "2025-09-20T14:35:00Z",
  "progress_percent": 78,
  "ai_navigation_hint": "Order is currently in 'brewing'. Use _templates['mark-ready'] only after quality_seal is verified, or poll _links['self'] after 15 seconds.",
  "_links": {
    "self": {
      "href": "/api/orders/ord_98765",
      "title": "Current potion brewing order state"
    },
    "describedby": {
      "href": "/api/schema/orders/brewing-state.json",
      "type": "application/schema+json",
      "title": "JSON Schema 2020-12 definition for progressive disclosure"
    },
    "collection": {
      "href": "/api/orders?state=brewing&limit=20",
      "title": "All active brewing orders"
    },
    "root": {
      "href": "/api/",
      "title": "API Entry Point"
    }
  },
  "_actions": [
    {
      "name": "mark-ready",
      "available": true,
      "method": "POST",
      "href": "/api/orders/ord_98765/transitions/ready",
      "description": "Transition order state from 'brewing' to 'ready' once cauldron temperature stabilizes."
    },
    {
      "name": "cancel-order",
      "available": true,
      "method": "POST",
      "href": "/api/orders/ord_98765/transitions/cancel",
      "description": "Abort brewing and issue an automatic refund before bottling begins."
    },
    {
      "name": "ship-order",
      "available": false,
      "reason": "Cannot ship while state is 'brewing'. Transition to 'ready' first.",
      "method": "POST",
      "href": "/api/orders/ord_98765/shipments"
    }
  ],
  "_templates": {
    "default": {
      "title": "Advance Brewing Order to Ready",
      "method": "POST",
      "contentType": "application/json",
      "target": "/api/orders/ord_98765/transitions/ready",
      "properties": [
        {
          "name": "brewer_id",
          "prompt": "Licensed Alchemist ID approving the batch",
          "required": true,
          "type": "text",
          "regex": "^alc_[0-9]{4}$"
        },
        {
          "name": "quality_seal",
          "prompt": "Quality inspection grade",
          "required": true,
          "options": {
            "inline": [
              "grade-a-pure",
              "grade-b-standard"
            ]
          }
        },
        {
          "name": "notify_customer",
          "prompt": "Send real-time webhook/email notification",
          "required": false,
          "value": "true"
        }
      ]
    },
    "cancel-order": {
      "title": "Cancel Potion Brewing Order",
      "method": "POST",
      "contentType": "application/json",
      "target": "/api/orders/ord_98765/transitions/cancel",
      "properties": [
        {
          "name": "reason_code",
          "prompt": "Cancellation reason",
          "required": true,
          "options": {
            "inline": [
              "customer_request",
              "ingredient_shortage",
              "cauldron_anomaly"
            ]
          }
        }
      ]
    }
  },
  "_embedded": {
    "item": {
      "id": "prod_potion_77",
      "name": "Elixir of Clarity",
      "quantity": 2,
      "_links": {
        "self": {
          "href": "/api/products/prod_potion_77"
        }
      }
    }
  }
}`,
  },
  {
    id: 'shift-left-4gate-ci',
    filename: 'shift-left-4gate-ci.yaml',
    standard: 'GitHub Actions Shift-Left CI/CD',
    chapterRef: 'Ch. 10 & Ch. 11',
    title: 'Pipeline Shift-Left 4 Cổng Kiểm Soát Hợp Đồng API (CI/CD)',
    summary:
      'Workflow GitHub Actions thực thi tự động hóa chất lượng API ngay trên mỗi Pull Request từ Central API Design Repo: Gate 1 (`spectral` + `OPA Rego`), Gate 2 (`openapi-changes` chặn breaking changes), Gate 3 (`ajv --spec=draft2020` + `prism` contract validation) và Gate 4 (`schemathesis` fuzz testing).',
    highlights: [
      'Gate 1 (Style & Policy-as-Code): chạy `spectral lint` kiểm tra naming/RFC 9457 và `opa eval` ép tuân thủ OAuth2 security policy.',
      'Gate 2 (Breaking Change Guard): chạy `openapi-changes` so sánh nhánh PR với `origin/main` để chặn xóa trường hoặc đổi rule ngầm.',
      'Gate 3 (Schema & Contract Validation): biên dịch & xác thực JSON Schema 2020-12 bằng `ajv --spec=draft2020` và kiểm chứng response với `prism`.',
      'Gate 4 (Property-Based Fuzzing): chạy `schemathesis run --checks all` sinh hàng trăm biên đầu vào phát hiện lỗi `5xx` trước khi deploy.',
    ],
    language: 'yaml',
    content: `name: API Contract Shift-Left 4-Gate Pipeline

on:
  pull_request:
    branches: [main]
    paths:
      - 'specs/**/*.yaml'
      - 'schemas/**/*.json'
      - 'policies/**/*.rego'

permissions:
  contents: read
  pull-requests: write

jobs:
  gate-1-lint-and-policy:
    name: 'Gate 1: Spectral Lint + OPA Policy-as-Code'
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Run Spectral Style Guide Linting
        run: |
          npm install -g @stoplight/spectral-cli
          spectral lint specs/magic-store-openapi-3.1.yaml --ruleset .spectral.yaml --fail-severity=error

      - name: Evaluate OPA Rego Security & Governance Policies
        run: |
          curl -sSL -o opa https://openpolicyagent.org/downloads/latest/opa_linux_amd64_static
          chmod +x opa
          npx js-yaml specs/magic-store-openapi-3.1.yaml > /tmp/openapi.json
          ./opa eval --fail-defined \
            --data policies/api_governance.rego \
            --input /tmp/openapi.json \
            "data.api.governance.deny"

  gate-2-breaking-changes:
    name: 'Gate 2: Breaking Change Detection (openapi-changes)'
    runs-on: ubuntu-latest
    needs: gate-1-lint-and-policy
    steps:
      - name: Checkout full git history
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Detect Breaking Changes against main
        run: |
          npm install -g @pb33f/openapi-changes
          git show origin/main:specs/magic-store-openapi-3.1.yaml > /tmp/base-openapi.yaml
          openapi-changes summary /tmp/base-openapi.yaml specs/magic-store-openapi-3.1.yaml \
            --no-logo --error-on-breaking

  gate-3-schema-and-prism:
    name: 'Gate 3: AJV Draft 2020-12 + Stoplight Prism Validation'
    runs-on: ubuntu-latest
    needs: gate-2-breaking-changes
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Compile & Validate JSON Schema 2020-12 via AJV CLI
        run: |
          npm install -g ajv-cli ajv-formats
          ajv compile --spec=draft2020 -c ajv-formats -s schemas/product-create.schema.json
          ajv validate --spec=draft2020 -c ajv-formats \
            -s schemas/product-create.schema.json \
            -d schemas/fixtures/wand-of-fireballs.json

      - name: Start Prism Mock Server & Verify Contract Examples
        run: |
          npm install -g @stoplight/prism-cli
          prism mock specs/magic-store-openapi-3.1.yaml --port 4010 --errors &
          PRISM_PID=$!
          sleep 3
          curl --fail -sS "http://127.0.0.1:4010/products?limit=10" | grep -q "items"
          kill $PRISM_PID

  gate-4-schemathesis-fuzzing:
    name: 'Gate 4: Schemathesis Property-Based Fuzz Testing'
    runs-on: ubuntu-latest
    needs: gate-3-schema-and-prism
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Python & Schemathesis
        uses: actions/setup-python@v5
        with:
          python-version: '3.12'

      - name: Run Schemathesis Fuzzing Suite (--checks all)
        env:
          STAGING_API_URL: \${{ secrets.STAGING_API_URL }}
          API_TEST_TOKEN: \${{ secrets.API_TEST_TOKEN }}
        run: |
          pip install schemathesis
          schemathesis run specs/magic-store-openapi-3.1.yaml \
            --base-url "$STAGING_API_URL" \
            --header "Authorization: Bearer $API_TEST_TOKEN" \
            --checks all \
            --max-examples 50 \
            --stateful=links`,
  },
  {
    id: 'arazzo-2024-checkout-workflow',
    filename: 'arazzo-2024-checkout-workflow.yaml',
    standard: 'Arazzo Specification 1.0.0 (2024)',
    chapterRef: 'Ch. 9 & Ch. 12',
    title: 'Arazzo 1.0.0 Workflow — Chuỗi Browse → Reserve → Checkout',
    summary:
      'Đặc tả Arazzo 1.0.0 (chuẩn mới 2024 của OpenAPI Initiative) mô tả chuỗi nghiệp vụ nhiều bước gọi nối tiếp trên Magic Items Store (`browse → reserve → checkout → poll`), kèm phân tích đối chiếu trực diện với điều hướng Hypermedia động (Ch. 12).',
    highlights: [
      'Liên kết trực tiếp tới OpenAPI Contract qua `sourceDescriptions` và tham chiếu chuẩn bằng `operationId`.',
      'Truyền dữ liệu giữa các bước bằng runtime expressions (`$steps.browseCatalog.outputs.firstProductId`).',
      'Khai báo tường minh `successCriteria` và `onFailure` (ví dụ xử lý `409 OutOfStock` trước khi thanh toán).',
      'Đối chiếu Ch.12: Arazzo xuất sắc cho orchestration tĩnh định trước (out-of-band), còn Hypermedia (HAL-FORMS) thiết yếu cho AI Agent thích nghi runtime theo trạng thái thật.',
    ],
    language: 'yaml',
    content: `arazzo: 1.0.0
info:
  title: Magic Items Store — Deterministic Checkout Workflow
  version: 1.0.0
  summary: Multi-step out-of-band orchestration (Browse -> Reserve -> Checkout -> Poll)
  description: |
    Demonstrates the OpenAPI Initiative Arazzo Specification (2024) from Chapters 9 & 12.
    Compare with ai-navigable-hal-forms.json:
      - Arazzo defines a STATIC, deterministic workflow known at design time (great for SDKs,
        E2E tests, and fixed B2B integrations).
      - Hypermedia (HAL-FORMS) exposes DYNAMIC, context-sensitive state transitions at runtime
        (essential for autonomous AI Agents adapting to inventory, roles, and state changes).

sourceDescriptions:
  - name: magicStoreApi
    url: ./magic-store-openapi-3.1.yaml
    type: openapi

workflows:
  - workflowId: browse-reserve-checkout
    summary: Browse wands, reserve stock, execute atomic DDD checkout, and confirm status
    inputs:
      type: object
      required: [category, quantity, paymentToken, idempotencyKey]
      properties:
        category:
          type: string
          default: wands
        quantity:
          type: integer
          minimum: 1
          maximum: 10
        paymentToken:
          type: string
        idempotencyKey:
          type: string
          format: uuid

    steps:
      - stepId: browseCatalog
        description: Discover available magical items filtered by category
        operationId: magicStoreApi.listProducts
        parameters:
          - name: filter[category]
            in: query
            value: $inputs.category
          - name: limit
            in: query
            value: 10
        successCriteria:
          - condition: $statusCode == 200
          - condition: $response.body#/items/0/id != null
        outputs:
          selectedProductId: $response.body#/items/0/id
          selectedPrice: $response.body#/items/0/price

      - stepId: reserveInventory
        description: Temporarily lock inventory before authorizing payment
        operationPath: magicStoreApi#/paths/~1reservations/post
        requestBody:
          contentType: application/json
          payload:
            product_id: $steps.browseCatalog.outputs.selectedProductId
            quantity: $inputs.quantity
            ttl_seconds: 300
        successCriteria:
          - condition: $statusCode == 201
        onFailure:
          - name: abortOnOutOfStock
            type: end
            criteria:
              - condition: $statusCode == 409
        outputs:
          reservationId: $response.body#/reservation_id

      - stepId: executeCheckout
        description: Invoke DDD Experience API POST /checkout with Idempotency-Key
        operationId: magicStoreApi.executeCheckout
        parameters:
          - name: Idempotency-Key
            in: header
            value: $inputs.idempotencyKey
        requestBody:
          contentType: application/json
          payload:
            items:
              - product_id: $steps.browseCatalog.outputs.selectedProductId
                quantity: $inputs.quantity
            reservation_id: $steps.reserveInventory.outputs.reservationId
            shipping_address:
              line1: '742 Arcane Boulevard'
              city: 'London'
              country_code: 'GB'
              postal_code: 'EC1A 1BB'
            payment_method_token: $inputs.paymentToken
        successCriteria:
          - condition: $statusCode == 201
        outputs:
          orderId: $response.body#/order_id
          orderStatus: $response.body#/status

      - stepId: startAsyncBrewingIfNeeded
        description: Trigger asynchronous brewing job and verify 202 Accepted response
        operationId: magicStoreApi.startPotionBrewing
        parameters:
          - name: order_id
            in: path
            value: $steps.executeCheckout.outputs.orderId
        requestBody:
          contentType: application/json
          payload:
            formula_code: 'ELX-2025'
        successCriteria:
          - condition: $statusCode == 202
        outputs:
          statusUrl: $response.header.Location
          retryAfter: $response.header.Retry-After

    outputs:
      orderId: $steps.executeCheckout.outputs.orderId
      finalStatusUrl: $steps.startAsyncBrewingIfNeeded.outputs.statusUrl`,
  },
];
