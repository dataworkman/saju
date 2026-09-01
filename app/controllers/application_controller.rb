class ApplicationController < ActionController::Base
  # The MVP is server-rendered and supports Safari as well as other browsers.
  around_action :use_locale

  helper_method :current_locale

  private

  def current_locale
    params[:locale].to_s == "ko" || (params[:locale].blank? && cookies[:locale] == "ko") ? :ko : :en
  end

  def use_locale(&action)
    cookies[:locale] = { value: current_locale, max_age: 1.year, httponly: true }
    I18n.with_locale(current_locale, &action)
  end
end
