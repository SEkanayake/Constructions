package com.construction.system;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class DatabaseMigrationRunner implements CommandLineRunner {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Override
    public void run(String... args) throws Exception {
        try {
            // Force add column if Hibernate update failed (Postgres specific check)
            jdbcTemplate.execute("ALTER TABLE inventory_items ADD COLUMN IF NOT EXISTS allocated_quantity INTEGER DEFAULT 0");
            
            // Fix old enum values in inventory_items
            jdbcTemplate.execute("UPDATE inventory_items SET category = 'TOOL' WHERE category = 'Tool'");
            jdbcTemplate.execute("UPDATE inventory_items SET category = 'CONSUMABLE' WHERE category = 'Material'");
            jdbcTemplate.execute("UPDATE inventory_items SET category = 'ASSET' WHERE category = 'Machine'");
            
            // Sync client_orders table and drop constraints that block modern fields
            jdbcTemplate.execute("ALTER TABLE client_orders ADD COLUMN IF NOT EXISTS name VARCHAR(255)");
            jdbcTemplate.execute("ALTER TABLE client_orders ADD COLUMN IF NOT EXISTS email VARCHAR(255)");
            jdbcTemplate.execute("ALTER TABLE client_orders ADD COLUMN IF NOT EXISTS phone VARCHAR(255)");
            jdbcTemplate.execute("ALTER TABLE client_orders ADD COLUMN IF NOT EXISTS address VARCHAR(255)");
            try {
                jdbcTemplate.execute("ALTER TABLE client_orders ALTER COLUMN contact_info DROP NOT NULL");
                jdbcTemplate.execute("ALTER TABLE client_orders ALTER COLUMN service_type DROP NOT NULL");
                jdbcTemplate.execute("ALTER TABLE client_orders ALTER COLUMN client_name DROP NOT NULL");
            } catch (Exception e) {}
            
            // Migrate old client_name to name
            try {
                jdbcTemplate.execute("UPDATE client_orders SET name = client_name WHERE name IS NULL AND client_name IS NOT NULL");
            } catch (Exception e) {}

            // Sync task_materials table columns
            jdbcTemplate.execute("ALTER TABLE task_materials ADD COLUMN IF NOT EXISTS quantity_required INTEGER");
            jdbcTemplate.execute("ALTER TABLE task_materials ADD COLUMN IF NOT EXISTS allocation_start_date TIMESTAMP");
            
            // Sync inventory_transactions table columns
            jdbcTemplate.execute("ALTER TABLE inventory_transactions ADD COLUMN IF NOT EXISTS cost_impact DOUBLE PRECISION");
            jdbcTemplate.execute("ALTER TABLE inventory_transactions ADD COLUMN IF NOT EXISTS transaction_type VARCHAR(255)");
            jdbcTemplate.execute("ALTER TABLE inventory_transactions ADD COLUMN IF NOT EXISTS project_id BIGINT");
            jdbcTemplate.execute("ALTER TABLE inventory_transactions ADD COLUMN IF NOT EXISTS task_id BIGINT");

            System.out.println("✅ Data migration: Successfully completed aggressive schema synchronization.");
        } catch (Exception e) {
            System.err.println("DatabaseMigrationRunner: Critical migration step failed. Error: " + e.getMessage());
        }
    }
}
