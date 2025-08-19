export interface Project {
  project_id: number
  name: string
  status: 'Selling' | 'Sold Out' | 'Coming Soon'
  property_type: string
  neighborhood: string
  card_image_url: string
  building_count: number
  unit_count: number
  starting_area_sqm: number
  summary: string
  location_address: string
  location_lat: number
  location_lng: number
  project_file_url: string
  created_at: string
  updated_at: string
}

export interface ProjectImage {
  image_id: number
  project_id: number
  image_url: string
  alt_text: string
  display_order: number
}

export interface Unit {
  unit_id: number
  project_id: number
  unit_name: string
  status: 'Available' | 'Sold' | 'Reserved'
  floor: string
  area_sqm: number
  bedrooms: number
  bathrooms: number
  floor_plan_pdf_url: string
}

export interface Feature {
  feature_id: number
  feature_name: string
}

export interface UnitFeatureJunction {
  unit_id: number
  feature_id: number
}

// Types for forms and API responses
export interface CreateProjectData extends Omit<Project, 'project_id' | 'created_at' | 'updated_at'> {}
export interface UpdateProjectData extends Partial<CreateProjectData> {}

export interface CreateUnitData extends Omit<Unit, 'unit_id'> {}
export interface UpdateUnitData extends Partial<CreateUnitData> {}

export interface CreateFeatureData extends Omit<Feature, 'feature_id'> {}
export interface UpdateFeatureData extends Partial<CreateFeatureData> {}

export interface CreateProjectImageData extends Omit<ProjectImage, 'image_id'> {}

// Extended types with relationships
export interface ProjectWithImages extends Project {
  images: ProjectImage[]
}

export interface UnitWithFeatures extends Unit {
  features: Feature[]
}

export interface ProjectWithUnitsAndImages extends Project {
  images: ProjectImage[]
  units: UnitWithFeatures[]
}
