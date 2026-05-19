<?php
/*
Plugin Name: WP Live Chat Support - Mobile and Desktop App
Plugin URL: http://wp-livechat.com
Description: Make use of the mobile and desktop apps to answer and take live chats
Version: 1.0.02
Author: WP-LiveChat
Author URI: http://wp-livechat.com
Contributors: WP-LiveChat, CodeCabin_, NickDuncan, Jarryd Long
Text Domain: wplivechat
Domain Path: /languages

*/

/*
* 1.0.02 - 2016-04-18 - High priority
* Various bugs fixed
* 
* 1.0.01 - 2016-02-02 - Medium priority
* Fixed a bug that tried to get the chat box when the cloud server was not enabled
* 
* 1.0.00
* Launch
* 
*/



/* TO DO

CHECK FOR CLOUD EXTENSION AND GIVE WARNING IF NOT ON */


global $wplc_mobile_version;
global $current_chat_id;
$wplc_mobile_version = "1.0.02";


add_action("init","wplc_md_load_updates");
function wplc_md_load_updates() {
    if (function_exists("wplc_version_control")) {

        if (class_exists("wplc_update_control")) { require_once(WPLC_BASIC_PLUGIN_DIR."/includes/update_control.class.php"); }
        $check_md = new wplc_update_control();
        $check_md->set_slug(basename(dirname(__FILE__)));
        $check_md->set_path(plugin_basename( __FILE__ ));
        $check_md->set_title(__("Mobile and Desktop App","wplivechat"));
        $check_md->activate();
    }
}




add_filter("wplc_filter_is_admin_logged_in","wplc_mobile_check_if_logged_in",10,1);
/**
 * Check if the app is running
 * @param  bool   $logged_in
 * @return array
 * @since  1.0.00
 * @author Nick Duncan <nick@codecabin.co.za>
 */
function wplc_mobile_check_if_logged_in($logged_in) {
    if (get_option('wp-live-chat-support-cloud-server_key') != "") {
        $url = 'http://ccplugins.co/wplc-api/app-api/v1/';
        $response = wp_remote_post($url, array(
            'method' => 'POST',
            'body' => array(
                'action' => 'online_check',
                'domain' => get_option('siteurl'),
                'api_key' => get_option('wp-live-chat-support-cloud-server_key')
            ),
        ));
        if ($response['body'] == '0') { 
            $logged_in['app'] = false;
        } else { 
            $logged_in['app'] = true;
        }
    }
    return $logged_in;
}


/**
 * Add to the settings page
 * @return void
 * @since  1.0.00
 * @author Nick Duncan <nick@codecabin.co.za>
 */
add_action("wplc_hook_settings_page_more_tabs","wplc_mobile_hook_control_settings_page_more_tabs");
function wplc_mobile_hook_control_settings_page_more_tabs() {
    $wplc_mobile_data = get_option("WPLC_MOBILE_SETTINGS");
  ?>
 <div id="tabs-10">            
    <h3><?php _e("Mobile and Desktop App Settings", "wplivechat") ?></h3>
    <table class='form-table' width='700'>
        <tr>
            <td width='400' valign='top'><?php _e("Enable mobile and desktop app", "wplivechat") ?>:</td> 
            <td>
                <input type="checkbox" name="wplc_enable_app" id="wplc_enable_app" value="1" <?php if(isset($wplc_mobile_data['wplc_enable_app']) && $wplc_mobile_data['wplc_enable_app'] == 1){ echo 'checked'; } ?>/>
            </td>
        </tr>
    </table>
</div>
  <?php
}

/**
 * Add to the tabs filter
 * @return void
 * @since  1.0.00
 * @author Nick Duncan <nick@codecabin.co.za>
 */

add_filter("wplc_filter_setting_tabs","wplc_mobile_filter_control_setting_tabs");
function wplc_mobile_filter_control_setting_tabs($tab_array) {
    $tab_array[10] = array(
      "href" => "#tabs-10",
      "icon" => 'fa fa-mobile-phone',
      "label" => __("App","wplivechat")
    );
    return $tab_array;
}


/**
* Check if this is the first time the user has run the plugin. If yes, set the default settings
* @since        1.0.0
* @return       void
* @author       Nick Duncan <nick@codecabin.co.za>
*/
add_action("init","wplc_mobile_first_run_check");
function wplc_mobile_first_run_check() {
    if (!get_option("WPLC_MOBILE_FIRST_RUN")) {
        /* set the default settings */
        $wplc_mobile_data['wplc_enable_app'] = 1;

        update_option('WPLC_MOBILE_SETTINGS', $wplc_mobile_data);
        update_option("WPLC_MOBILE_FIRST_RUN",true);
    }
}


/**
* Latch onto the default POST handling when saving live chat settings
* @since        1.0.0
* @param       
* @return       void
*/
add_action('wplc_hook_admin_settings_save','wplc_mobile_save_settings');
function wplc_mobile_save_settings() {
    if (isset($_POST['wplc_save_settings'])) {
        if (isset($_POST['wplc_enable_app'])) {
            $wplc_mobile_data['wplc_enable_app'] = esc_attr($_POST['wplc_enable_app']);
        } else {
            $wplc_mobile_data['wplc_enable_app'] = 0;
        }
                
        update_option('WPLC_MOBILE_SETTINGS', $wplc_mobile_data);

    }
}

/**
 * Let the basic know that we are using a premium add-on
 * @param  int $count
 * @return int
 */
add_filter("wplc_filter_menu_api","wplc_mobile_filter_control_menu_api",1,1);
function wplc_mobile_filter_control_menu_api($count) {
    $count++;
    return $count;
}

