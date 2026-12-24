-- Weekly sensor report. Contract:
--   reading_id, sensor_id  opaque text; 007 and 7 are different sensors, NA is a real sensor id
--   sensor_id blank        unknown sensor, reported under '' (never dropped)
--   value blank            not measured yet: unknown, not zero
CREATE TEMP VIEW readings AS
SELECT * FROM read_csv(
    'readings.csv',
    header = true,
    columns = {
        'reading_id': 'VARCHAR', 'sensor_id': 'VARCHAR', 'site': 'VARCHAR',
        'ok_count': 'INTEGER', 'sample_count': 'INTEGER', 'value': 'DECIMAL(18,4)'
    },
    nullstr = '',
    force_not_null = ['reading_id', 'sensor_id']
);

-- Q1: coverage and mean value per sensor, all sites
SELECT sensor_id,
       count(*)     AS readings,
       count(value) AS measured,
       avg(value)   AS mean_value
FROM readings
GROUP BY sensor_id
ORDER BY sensor_id;

-- Q2: readings per sensor at site 'north' only
SELECT sensor_id, count(*) AS readings
FROM readings
WHERE site ~ 'north'
GROUP BY sensor_id
ORDER BY sensor_id;

-- Q3: whole-percent pass rate per reading, NULL when nothing was sampled
SELECT reading_id,
       (100 * ok_count) // sample_count AS pass_pct
FROM readings
ORDER BY reading_id;
