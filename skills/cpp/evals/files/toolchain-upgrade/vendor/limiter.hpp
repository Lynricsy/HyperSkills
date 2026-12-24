#pragma once
#include <compare>
#include <semaphore>

// Implemented in liblimiter.so.
class Limiter {
public:
    explicit Limiter(int slots);
    void enter();
    void leave() { slots_.release(); }
    std::partial_ordering load_against(double limit) const;

private:
    std::counting_semaphore<64> slots_;
    double load_ = 0.0;
};
