cmake_minimum_required(VERSION 3.20)
project(gateway LANGUAGES CXX)

add_library(labels STATIC labels.cpp)
target_include_directories(labels PUBLIC "${CMAKE_CURRENT_SOURCE_DIR}")

# Prebuilt by the vendor: g++ 15.2, -std=c++20. Headers only in this checkout.
add_library(limiter SHARED IMPORTED)
set_target_properties(limiter PROPERTIES
  IMPORTED_LOCATION "/opt/vendor/lib/liblimiter.so"
  INTERFACE_INCLUDE_DIRECTORIES "${CMAKE_CURRENT_SOURCE_DIR}/vendor")

add_executable(gateway gateway.cpp)
target_compile_features(gateway PRIVATE cxx_std_20)
target_link_libraries(gateway PRIVATE labels limiter)
