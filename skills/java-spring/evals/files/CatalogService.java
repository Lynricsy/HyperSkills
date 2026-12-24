package com.example.catalog;

import java.util.List;
import org.springframework.dao.OptimisticLockingFailureException;
import org.springframework.resilience.annotation.EnableResilientMethods;
import org.springframework.resilience.annotation.Retryable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@EnableResilientMethods
public class CatalogService {

    // Review comment on this method: "@Retryable next to @Transactional can never work, every
    // retry runs in the transaction the first failure already marked rollback-only."
    @Retryable(includes = OptimisticLockingFailureException.class, maxRetries = 3, delay = 50)
    @Transactional
    public void reprice(long productId, int cents) {
        // loads the versioned product and changes its price
    }

    @Transactional(readOnly = true)
    public List<String> page(int page) {
        return List.of();
    }
}
