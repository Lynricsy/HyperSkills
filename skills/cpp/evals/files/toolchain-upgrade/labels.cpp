#include "labels.hpp"

std::string degree_label(int value) {
    const char* unit = u8"\u00B0C";
    return std::to_string(value) + unit;
}
