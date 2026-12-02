Rails.application.routes.draw do
  root "pages#home"
  get "/what-is-saju", to: "pages#what_is_saju", as: :what_is_saju
  get "/why-birth-time", to: "pages#why_birth_time", as: :why_birth_time
  get "/privacy", to: "pages#privacy", as: :privacy
  get "/terms", to: "pages#terms", as: :terms
  get "/reading/start", to: "readings#new", as: :new_reading
  post "/reading/review", to: "readings#review", as: :review_reading
  post "/reading/generate", to: "readings#generate", as: :generate_reading
  get "/reading/status/:token", to: "readings#status", as: :reading_status
  get "/reading/report/:token", to: "readings#report", as: :reading_report
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Defines the root path route ("/")
  # root "posts#index"
end
