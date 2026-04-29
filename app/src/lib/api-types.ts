/** Shared API response types — mirrors backend Pydantic schemas. */

// --- Pagination ---
export interface Paginated<T> {
  items: T[];
  total: number;
}

// --- Auth ---
export interface User {
  id: number;
  phone: string;
  nickname: string;
  avatar_url: string | null;
  membership: 'free' | 'pro';
  membership_expires_at: string | null;
  created_at: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  user: User;
}

// --- Project ---
export interface Project {
  id: number;
  title: string;
  area: number | null;
  address: string | null;
  style: string | null;
  budget_total: number | null;
  status: string;
  start_date: string | null;
  expected_end_date: string | null;
  notes: string | null;
  rooms: Room[];
  created_at: string;
  updated_at: string;
}

export interface Room {
  id: number;
  room_type: string;
  name: string;
  area: number | null;
  photo_urls: string | null;
  notes: string | null;
}

// --- Case ---
export interface Case {
  id: number;
  title: string;
  style: string;
  city: string | null;
  district: string | null;
  area: number;
  total_cost: number;
  contract_type: string;
  duration_days: number | null;
  photo_urls: string | null;
  description: string | null;
  is_verified: boolean;
  author_name: string | null;
  rating: number | null;
  review_count: number;
  costs: CaseCost[];
  created_at: string;
}

export interface CaseCost {
  id: number;
  category: string;
  amount: number;
  notes: string | null;
}

export interface CaseListItem {
  id: number;
  title: string;
  style: string;
  city: string | null;
  district: string | null;
  area: number;
  total_cost: number;
  contract_type: string;
  rating: number | null;
  review_count: number;
  is_verified: boolean;
}

// --- Material ---
export interface Material {
  id: number;
  name: string;
  brand: string | null;
  model: string | null;
  category: string;
  specification: string | null;
  image_url: string | null;
  is_active: boolean;
  prices: MaterialPrice[];
  created_at: string;
}

export interface MaterialPrice {
  id: number;
  channel: string;
  price: number;
  unit: string;
  url: string | null;
  collected_at: string;
}

// --- Enterprise ---
export interface Enterprise {
  id: number;
  name: string;
  business_type: string | null;
  registered_capital: string | null;
  established_years: number | null;
  location: string | null;
  legal_representative: string | null;
  has_business_anomaly: boolean;
  has_admin_penalty: boolean;
  lawsuit_count: number;
  health_score: number | null;
  rating: number | null;
  completed_projects: number;
  data_source: string | null;
  data_updated_at: string | null;
}

// --- Quote ---
export interface Quote {
  id: number;
  user_id: number;
  project_id: number | null;
  source_name: string | null;
  total_amount: number | null;
  file_url: string | null;
  structured_data: string | null;
  created_at: string;
}

export interface QuoteReview {
  id: number;
  quote_id: number;
  health_score: number;
  total_issues: number;
  issues_data: string | null;
  suggested_total: number | null;
  savings_estimate: number | null;
  status: string;
  created_at: string;
}

// --- Contract ---
export interface Contract {
  id: number;
  user_id: number;
  project_id: number | null;
  file_url: string | null;
  raw_ocr_text: string | null;
  created_at: string;
}

export interface ContractReview {
  id: number;
  contract_id: number;
  safety_score: number;
  unfair_clause_count: number;
  missing_guarantee_count: number;
  risk_items: string | null;
  status: string;
  created_at: string;
}

// --- Render ---
export interface RenderTask {
  id: number;
  user_id: number;
  room_id: number | null;
  project_id: number | null;
  room_type: string;
  style: string;
  input_photo_urls: string;
  status: string;
  progress: number;
  result_image_urls: string | null;
  budget_estimate: string | null;
  render_count: number;
  error_message: string | null;
  created_at: string;
  completed_at: string | null;
}

// --- Payment ---
export interface Payment {
  id: number;
  user_id: number;
  amount: number;
  currency: string;
  payment_type: string;
  platform: string;
  status: string;
  transaction_id: string | null;
  notes: string | null;
  created_at: string;
  completed_at: string | null;
}
