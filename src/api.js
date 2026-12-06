const axios = require('axios');

const BASE_URL = 'https://api.builtwith.com';

const ENDPOINTS = {
  whoami: {
    name: 'WhoAmI',
    description: 'Check API key identity and plan details',
    path: '/whoamiv1/api.json',
    params: [],
  },
  usage: {
    name: 'Usage',
    description: 'View API usage statistics',
    path: '/usagev2/api.json',
    params: [],
  },
  domain: {
    name: 'Domain API',
    description: 'Technology + metadata for a domain',
    path: '/v27/api.json',
    params: [
      { name: 'LOOKUP', required: true, description: 'Domain to look up (e.g. example.com)' },
      { name: 'NOPII', required: false, description: 'Exclude PII (1 to enable)' },
      { name: 'NOMETA', required: false, description: 'Exclude metadata (1 to enable)' },
      { name: 'NOATTR', required: false, description: 'Exclude attributes (1 to enable)' },
      { name: 'LIVEONLY', required: false, description: 'Only live technologies (1 to enable)' },
      { name: 'FDRANGE', required: false, description: 'First detected date range filter' },
      { name: 'LDRANGE', required: false, description: 'Last detected date range filter' },
    ],
  },
  change: {
    name: 'Change API',
    description: 'Technology additions and removals with business context',
    path: '/change1/api.json',
    params: [
      { name: 'LOOKUP', required: true, description: 'Domain or comma-separated domains (e.g. example.com,builtwith.com)' },
      { name: 'SINCE', required: false, description: 'Natural language date (e.g. last month; default 3 months)' },
    ],
  },
  lists: {
    name: 'Lists API',
    description: 'Sites using a specific technology',
    path: '/lists14/api.json',
    params: [
      { name: 'TECH', required: true, description: 'Technology name (e.g. Shopify)' },
      { name: 'OTHERTECHS', required: false, description: 'Comma-separated additional required technologies (max 16)' },
      { name: 'COUNTRY', required: false, description: 'Comma-separated country filters (e.g. US,CA)' },
      { name: 'SINCE', required: false, description: 'Date or relative time filter (e.g. 30 days ago)' },
      { name: 'ECOMMERCE_CATEGORY', required: false, description: 'Ecommerce category (e.g. Health-Beauty)' },
      { name: 'PRIMARY_BUSINESS', required: false, description: 'Primary business (e.g. Accounting-Tax)' },
      { name: 'BUSINESS_MODEL', required: false, description: 'Business model (e.g. B2B)' },
      { name: 'TARGET_CUSTOMER', required: false, description: 'Target customer (e.g. Retailers)' },
      { name: 'CUSTOMER_SIZE', required: false, description: 'Customer size (e.g. Mid-Market)' },
      { name: 'META', required: false, description: 'Include company metadata (yes to enable)' },
      { name: 'SPEND', required: false, description: 'Monthly technology spend filter (number|operator, e.g. 100|GT)' },
      { name: 'REVENUE', required: false, description: 'Estimated ecommerce sales revenue filter (e.g. 100000|GT)' },
      { name: 'EMPLOYEES', required: false, description: 'Employee count filter (e.g. 50|GTE)' },
      { name: 'SKU', required: false, description: 'Product count filter (e.g. 1000|GTE)' },
      { name: 'AIM', required: false, description: 'AI maturity filter (e.g. 50|GTE)' },
      { name: 'AIO', required: false, description: 'AI openness filter (e.g. 50|GTE)' },
      { name: 'AIR', required: false, description: 'AI readiness filter (e.g. 50|GTE)' },
      { name: 'AIV', required: false, description: 'AI visibility filter (e.g. 50|GTE)' },
      { name: 'OFFSET', required: false, description: 'Pagination offset token' },
    ],
  },
  ecommerceCategories: {
    name: 'Ecommerce Categories',
    description: 'List filter IDs and display names',
    path: '/lists14/api.json',
    noApiKey: true,
    fixedParams: { ECOMMERCE_CATEGORIES: 'yes' },
    params: [],
  },
  primaryBusinesses: {
    name: 'Primary Businesses',
    description: 'List filter IDs and display names',
    path: '/lists14/api.json',
    noApiKey: true,
    fixedParams: { PRIMARY_BUSINESSES: 'yes' },
    params: [],
  },
  relationships: {
    name: 'Relationships API',
    description: 'Relationships between sites via shared identifiers',
    path: '/rv5/api.json',
    params: [
      { name: 'PAGE', required: false, description: 'Positive page number; follow next_page while more_results is true' },
      { name: 'IP', required: false, description: 'Include IP identifiers (yes to enable)' },
      { name: 'LOOKUP', required: true, description: 'Domain to look up (e.g. example.com)' },
    ],
  },
  free: {
    name: 'Free API',
    description: 'Summary counts and updates for technology groups',
    path: '/free1/api.json',
    params: [
      { name: 'LOOKUP', required: true, description: 'Domain to look up (e.g. example.com)' },
    ],
  },
  companyToUrl: {
    name: 'Company to URL',
    description: 'Discover domains from company names',
    path: '/ctu3/api.json',
    params: [
      { name: 'COMPANY', required: true, description: 'Company name to search' },
    ],
  },
  tags: {
    name: 'Tags API',
    description: 'Domains related to IPs and site attributes',
    path: '/tag1/api.json',
    params: [
      { name: 'LOOKUP', required: true, description: 'Tag lookup (e.g. IP-1.2.3.4)' },
    ],
  },
  recommendations: {
    name: 'Recommendations',
    description: 'Technology recommendations for a domain',
    path: '/rec1/api.json',
    params: [
      { name: 'LOOKUP', required: true, description: 'Domain to look up (e.g. example.com)' },
    ],
  },
  redirects: {
    name: 'Redirects API',
    description: 'Redirect history for a domain',
    path: '/redirect1/api.json',
    params: [
      { name: 'LOOKUP', required: true, description: 'Domain to look up (e.g. example.com)' },
    ],
  },
  keywords: {
    name: 'Keywords API',
    description: 'Keywords associated with a domain',
    path: '/kw2/api.json',
    params: [
      { name: 'LOOKUP', required: true, description: 'Domain to look up (e.g. example.com)' },
    ],
  },
  trends: {
    name: 'Trends API',
    description: 'Technology adoption trends',
    path: '/trends/v6/api.json',
    params: [
      { name: 'TECH', required: true, description: 'Technology name (e.g. Shopify)' },
    ],
  },
  product: {
    name: 'Product API',
    description: 'Find websites selling specific products',
    path: '/productv1/api.json',
    params: [
      { name: 'QUERY', required: true, description: 'Product search query' },
      { name: 'PAGE', required: false, description: 'Page number (default 0)' },
      { name: 'LIMIT', required: false, description: 'Results per page (default 50)' },
    ],
  },
  trust: {
    name: 'Trust API',
    description: 'Trust and fraud signals for a domain',
    path: '/trustv2/api.json',
    params: [
      { name: 'LOOKUP', required: true, description: 'Domain to look up (e.g. example.com)' },
    ],
  },
  vat: {
    name: 'VAT API',
    description: 'VAT, GST, and other company registration numbers for websites',
    path: '/vat1/api.json',
    params: [
      { name: 'LOOKUP', required: true, description: '1 to 16 comma-separated domains (e.g. example.com,builtwith.com)' },
    ],
  },
  vatTypes: {
    name: 'VAT Types API',
    description: 'Reference list of registration types returned by the VAT API (no API key required)',
    path: '/vat1/types.json',
    params: [],
  },
  mcpRegistry: {
    name: 'MCP Registry API',
    description: 'Search and browse the BuiltWith MCP registry of discovered remote MCP servers (no API credits)',
    path: '/mcp2/api.json',
    params: [
      { name: 'SEARCH', required: false, description: 'Matches domain, description, endpoint URL, and tool names/descriptions' },
      { name: 'CATEGORY', required: false, description: 'Category to filter by (e.g. developer-tools)' },
      { name: 'OFFSET', required: false, description: 'Pagination offset' },
    ],
  },
  mcpRegistryV2: {
    name: 'MCP Registry API (v2)',
    description: 'Search and browse the BuiltWith MCP registry (v2), with per-endpoint auth flags and first/last detected dates (no API credits)',
    path: '/mcp2/api.json',
    params: [
      { name: 'SEARCH', required: false, description: 'Matches domain, description, endpoint URL, and tool names/descriptions' },
      { name: 'CATEGORY', required: false, description: 'Category to filter by (e.g. developer-tools)' },
      { name: 'OFFSET', required: false, description: 'Pagination offset' },
    ],
  },
  vector: {
    name: 'Vector Search',
    description: 'Search technologies and categories by text using semantic similarity',
    path: '/vector/v1/api.json',
    params: [
      { name: 'QUERY', required: true, description: 'Text search query (e.g. react framework)' },
      { name: 'LIMIT', required: false, description: 'Number of results (default 10, max 100)' },
    ],
  },
  keywordSearch: {
    name: 'Keyword Search',
    description: 'Find websites containing a specific keyword',
    path: '/kws1/api.json',
    params: [
      { name: 'KEYWORD', required: true, description: 'Keyword to search for (e.g. perfume)' },
      { name: 'LIMIT', required: false, description: 'Results per page (16-1000, default 100)' },
      { name: 'OFFSET', required: false, description: 'Pagination offset (NextOffset from previous response)' },
    ],
  },
  ask: {
    name: 'Ask API',
    description: 'Natural language website list lookup (e.g. "Magento websites in Spain")',
    path: '/ask1/api.json',
    params: [
      { name: 'QUERY', required: true, description: 'Natural language query (e.g. Magento websites in Spain)' },
      { name: 'COMMIT', required: false, description: 'Set to true to run a full report (up to 1000 results)' },
      { name: 'NEXTOFFSET', required: false, description: 'Pagination offset from previous response NextOffset' },
      { name: 'META', required: false, description: 'Set to yes to include metadata' },
    ],
  },
  agentAuthStart: {
    name: 'Agent Auth Start',
    description: 'Start Agent Device-Code Authorization. Returns device_code and verification_uri. No API key required.',
    path: '/agent-auth/start',
    method: 'POST',
    noApiKey: true,
    params: [],
  },
  agentAuthToken: {
    name: 'Agent Auth Token',
    description: 'Poll for Device-Code Authorization result. Returns access_token on approval. No API key required.',
    path: '/agent-auth/token',
    method: 'POST',
    noApiKey: true,
    params: [
      { name: 'device_code', required: true, description: 'Device code received from Agent Auth Start' },
    ],
  },
};

async function callApi(endpointKey, apiKey, paramValues) {
  const endpoint = ENDPOINTS[endpointKey];
  if (!endpoint) throw new Error(`Unknown endpoint: ${endpointKey}`);

  const url = `${BASE_URL}${endpoint.path}`;

  if (endpoint.method === 'POST') {
    const response = await axios.post(url, paramValues || {}, { timeout: 30000 });
    return response.data;
  }

  const queryParams = endpoint.noApiKey ? { ...endpoint.fixedParams } : { KEY: apiKey };
  for (const [key, value] of Object.entries(paramValues)) {
    if (value !== undefined && value !== '') {
      queryParams[key] = value;
    }
  }

  const response = await axios.get(url, {
    params: queryParams,
    timeout: 30000,
  });

  return response.data;
}

module.exports = { ENDPOINTS, callApi, BASE_URL };
