# frozen_string_literal: true

source "https://rubygems.org"

git_source(:github) { |repo| "https://github.com/#{repo}.git" }

ruby "4.0.10" # TODO: use file: '.tool-versions' when heroku supports it. (bundler >= 2.5)

gem "rails", "6.1.7.10"

# Rails 6.1 still calls JSON.parse/generate with `quirks_mode: true`, which the
# json 3.x line removed. Pin below 3.0 until we can upgrade Rails.
gem "json", "< 3.0"

# Rails 6.1 (and the json 2.6 line it pins us to) and our RuboCop version still
# require these as if they were part of the standard library. Ruby 3.4 and 4.0
# moved them to bundled gems, which Bundler only loads when they are listed here.
# They are in :development as well as the default group because the RuboCop CI
# job skips the default group.
group :default, :development do
  gem "base64"
  gem "benchmark"
  gem "drb"
  gem "mutex_m"
  gem "ostruct"
  gem "tsort"
end

# Production app server
gem "puma", "~> 8.1"
gem "pg", "~> 1.5"

# Front-end Assets
gem "webpacker"

# Reduces boot times through caching; required in config/boot.rb
gem "bootsnap", ">= 1.4.4", require: false

# Login via 3rd party services.
gem "omniauth"
gem "omniauth-rails_csrf_protection"
gem "omniauth-google-oauth2"
gem "omniauth-microsoft_graph"
gem "omniauth-discourse", github: "29th/omniauth-discourse"
gem "omniauth-clever", github: "ClassTagInc/omniauth-clever", branch: "allow-newer-omniauth-oauth2-versions"
gem "omniauth-yahoo-oauth2", github: "nevans/omniauth-yahoo-oauth2"

# for timezone information for windows users
gem "tzinfo-data"

# Error Tracking
gem "sentry-ruby"
gem "sentry-rails"

# Render email templates
gem "liquid"

# Store uploaded files
gem "aws-sdk-s3", require: false

# Render images for file uploads in pages
gem "image_processing", ">= 1.2"

gem "selectize-rails"
gem "smarter_csv", "~> 1.4"
gem "activerecord-import", require: false

gem "httparty", "~> 0.24"

gem "country_select", "~> 8.0"

group :development do
  gem "annotate"

  # Intercept and view emails in a browser
  gem "letter_opener"
  gem "letter_opener_web", "~> 2"
  # Access an IRB console on exception pages or by using <%= console %> in views
  gem "web-console"

  gem "rack-mini-profiler", "~> 2.0"
  gem "listen", "~> 3.3"
end

# Keep these out of every group Heroku installs (BUNDLE_WITHOUT=development:test).
# A gem is only skipped when all of its groups are excluded, so adding another
# group here pulls pronto and its native dependency rugged into production builds.
group :development, :test do
  gem "debug"

  gem "pronto", require: false
  gem "rubocop", require: false
  gem "rubocop-performance", require: false
  gem "rubocop-rails", require: false
  gem "rubocop-rspec", require: false
  gem "haml-lint", require: false
  gem "pronto-flay", require: false
  gem "pronto-haml", require: false
  gem "pronto-rubocop", require: false
  gem "rubocop-faker", require: false
end

# setup Cucumber, RSpec support
group :test do
  gem "rspec-rails"
  gem "simplecov", require: false
  gem "simplecov-json", require: false
  gem "simplecov-console", require: false
  gem "simplecov-csv", require: false
  gem "cucumber-rails", require: false
  gem "database_cleaner"
  gem "factory_bot_rails"
  # gem "metric_fu" # removed until ruby 3.x compat is fixed.
  gem "selenium-webdriver"

  # Accessibility Testing
  gem "axe-core-rspec"
  gem "axe-core-cucumber"

  # Test suite speedup
  gem "rails-controller-testing"
end
