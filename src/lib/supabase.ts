import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database helper functions
export const createProjectsTable = async () => {
  const { data, error } = await supabase.rpc('create_projects_table')
  if (error) throw error
  return data
}

export const createProjectImagesTable = async () => {
  const { data, error } = await supabase.rpc('create_project_images_table')
  if (error) throw error
  return data
}

export const createUnitsTable = async () => {
  const { data, error } = await supabase.rpc('create_units_table')
  if (error) throw error
  return data
}

export const createFeaturesTable = async () => {
  const { data, error } = await supabase.rpc('create_features_table')
  if (error) throw error
  return data
}

export const createUnitFeaturesJunctionTable = async () => {
  const { data, error } = await supabase.rpc('create_unit_features_junction_table')
  if (error) throw error
  return data
}
