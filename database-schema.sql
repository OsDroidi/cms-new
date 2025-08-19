-- Real Estate CMS Database Schema for Supabase
-- Run these SQL commands in your Supabase SQL editor

-- 1. Projects table
CREATE TABLE projects (
    project_id SERIAL PRIMARY KEY,
    
    -- Display Information (for listing cards)
    name VARCHAR(255) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Coming Soon' CHECK (status IN ('Selling', 'Sold Out', 'Coming Soon')),
    property_type VARCHAR(255),
    neighborhood VARCHAR(255),
    card_image_url VARCHAR(255),
    
    -- Quick Facts (for listing cards)
    building_count INT,
    unit_count INT,
    starting_area_sqm DECIMAL(10, 2),
    
    -- Detailed Information (for project detail page)
    summary TEXT,
    location_address TEXT,
    location_lat DECIMAL(10, 8),
    location_lng DECIMAL(11, 8),
    project_file_url VARCHAR(255),
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Project images table
CREATE TABLE project_images (
    image_id SERIAL PRIMARY KEY,
    project_id INT NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    alt_text VARCHAR(255),
    display_order INT DEFAULT 0,
    
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE
);

-- 3. Units table
CREATE TABLE units (
    unit_id SERIAL PRIMARY KEY,
    project_id INT NOT NULL,
    unit_name VARCHAR(100) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Available' CHECK (status IN ('Available', 'Sold', 'Reserved')),
    floor VARCHAR(100),
    area_sqm DECIMAL(10, 2),
    bedrooms INT,
    bathrooms INT,
    floor_plan_pdf_url VARCHAR(255),
    
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE
);

-- 4. Features table
CREATE TABLE features (
    feature_id SERIAL PRIMARY KEY,
    feature_name VARCHAR(255) UNIQUE NOT NULL
);

-- 5. Unit features junction table
CREATE TABLE unit_features_junction (
    unit_id INT NOT NULL,
    feature_id INT NOT NULL,
    
    PRIMARY KEY (unit_id, feature_id),
    FOREIGN KEY (unit_id) REFERENCES units(unit_id) ON DELETE CASCADE,
    FOREIGN KEY (feature_id) REFERENCES features(feature_id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_property_type ON projects(property_type);
CREATE INDEX idx_project_images_project_id ON project_images(project_id);
CREATE INDEX idx_project_images_display_order ON project_images(display_order);
CREATE INDEX idx_units_project_id ON units(project_id);
CREATE INDEX idx_units_status ON units(status);
CREATE INDEX idx_unit_features_unit_id ON unit_features_junction(unit_id);
CREATE INDEX idx_unit_features_feature_id ON unit_features_junction(feature_id);

-- Insert some sample features
INSERT INTO features (feature_name) VALUES 
('موقف'),
('غرفة خادمة'),
('مدخل خاص'),
('حوش'),
('مصعد'),
('تكييف مركزي'),
('شرفة'),
('مطبخ مجهز'),
('غرفة غسيل'),
('أمن وحراسة');

-- Enable Row Level Security (RLS) if needed
-- ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE project_images ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE units ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE features ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE unit_features_junction ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (adjust as needed for your security requirements)
-- CREATE POLICY "Enable read access for all users" ON projects FOR SELECT USING (true);
-- CREATE POLICY "Enable all access for authenticated users" ON projects FOR ALL USING (auth.role() = 'authenticated');

-- Repeat similar policies for other tables as needed
