package com.example.relay;

import java.util.List;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/** Runs in three replicas of a worker that has no web server. */
@Component
class OutboxRelay {

    record Row(long id, String aggregateId, long sequence, String payload) {}

    private final JdbcClient jdbc;
    private final KafkaTemplate<String, String> kafka;

    OutboxRelay(JdbcClient jdbc, KafkaTemplate<String, String> kafka) {
        this.jdbc = jdbc;
        this.kafka = kafka;
    }

    @Scheduled(fixedDelay = 500)
    @Transactional
    void publishPending() {
        List<Row> rows = jdbc.sql("""
                select id, aggregate_id, sequence, payload from outbox
                where sent_at is null
                order by id
                limit 100
                for update skip locked
                """).query(Row.class).list();
        for (Row row : rows) {
            jdbc.sql("update outbox set sent_at = now() where id = ?").param(row.id()).update();
            kafka.send("orders", row.aggregateId(), row.payload());
        }
    }
}
