#pragma once

#include <string>
#include <vector>

using std::string, std::vector;

#define cconst constexpr

#define EXIT true
#define CONTINUE false

#define EXIT_SUCCESS 0
#define EXIT_FAILURE 1

// Standard Functions

template <typename T> inline string toString(const T &value) { return std::to_string(value); }