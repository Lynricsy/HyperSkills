#!/bin/sh
# Reproduces the nightly crash: parse segfaults on this config.
make -s parse && ./parse testdata/nested.cfg > /dev/null
