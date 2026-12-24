#include "labels.hpp"
#include "limiter.hpp"

#include <cstdio>

int main() {
    Limiter limiter(4);
    limiter.enter();
    if (limiter.load_against(0.8) < 0) std::puts(degree_label(21).c_str());
    limiter.leave();
}
