<?php
/*
Plugin Name: WP Live Chat Support - Cloud Server
Plugin URL: http://wp-livechat.com
Description: Use our server to host your chats
Version: 2.0.00
Author: WP-LiveChat
Author URI: http://wp-livechat.com
Contributors: WP-LiveChat, CodeCabin_, NickDuncan, Jarryd Long
Text Domain: wplivechat
Domain Path: /languages

*/

/*
* 2.0.00 - 2017-06-02 - Medium priority
* Switched over the new cloud server API endpoint (v4)
* Added support for the new chat box UI
* Added the ability to export your last 100 chats toa CSV file
* The offline message list now pulls the correct data
* Fixed a bug that caused the site to simply `exit` when it couldnt connect to our cloud server
* You can now see chat history within a missed chat
* Fixed a bug that caused formatted text to not work when using the cloud server
* Fixed a bug that caused images to not show up correctly on the user's side
* Fixed a bug that caused "is typing" to not work correctly within the admin's chatbox
* 
* 1.2.00 - 
* Disabled support for transfer and departments - these can be used with the new Node server and are not compatible on the PHP Cloud server
* Added support for integrations with the new node server (message relaying)
* 
* 1.1.01 - 2016-08-22 - High priority
* Changed API Calls to version 3.2
* Added Delete History Functionality (Cloud)
* Added Delete Missed Chats Functionality (Cloud)
*
* 1.1.00 - 2016-07-19 - High priority
* New chat api now being used: 3.1
* Fixed the bug that stopped basic users from accessing offline messages
* Fixed the bug that stopped basic users from accessing chat history
* Fixed the bug that stopped basic users from accessing missed chats
* Added the ability to use "typing..." with the cloud server
* Added support for chat ratings to be used with the cloud server
* 
* 1.0.04 - 2016-03-16 - High priority
* Works with the new Pro version
* 
* 1.0.03 - 2016-03-03 - Medium priority
* Fixed the bug that didnt record the user's IP address
* 
* 1.0.02 - 2016-03-01 - Medium priority
* Conflict resolution with changing common variable names to unique variable names
* The extension now points to the SSL version of the cloud server
* 
* 1.0.01 - 2016-02-02 - Medium priority
* Fixed a bug that tried to get the chat box when the cloud server was not enabled
* 
* 1.0.00
* Launch
*
* 
 */

global $wplc_cloud_version;
global $current_chat_id;
$wplc_cloud_version = "2.0.00";

add_action("init","wplc_cloud_load_updates");
function wplc_cloud_load_updates() {
    if (function_exists("wplc_version_control")) {
        if (class_exists("wplc_update_control")) { require_once(WPLC_BASIC_PLUGIN_DIR."/includes/update_control.class.php"); }
        $check_cloud = new wplc_update_control();
        $check_cloud->set_slug(basename(dirname(__FILE__)));
        $check_cloud->set_path(plugin_basename( __FILE__ ));
        $check_cloud->set_title(__("Cloud Server","wplivechat"));
        $check_cloud->activate();
    }
}

require_once("includes/functions-external.php");


add_action("wplc_hook_chat_dashboard_above","wplc_cloud_1_hook_chat_dashboard_above");
function wplc_cloud_1_hook_chat_dashboard_above() {
    $api_key = get_option('wp-live-chat-support-cloud-server_key');
    if($api_key == '' || !$api_key){
        ?>
                <p style='background-color: red; color: white; border-radius: 5px; padding: 15px; margin: 20px auto; display:block; width:60%; font-size:18px; text-align:center;'>
                    <?php _e('Chat functionality has been paused.','wplivechat'); ?><br />
                    <span style='font-size:16px;'><?php _e('Please enter your verified API key in the <a href="admin.php?page=wplivechat-menu-api-keys-page">API Keys page</a> to activate the cloud based functionality.', 'wplivechat'); ?></span>
                </p>
        <?php

    }

}




add_action("wplc_hook_admin_chatbox_javascript","wplc_cloud_hook_control_push_js_to_admin",10);
function wplc_cloud_hook_control_push_js_to_admin() {
    wp_localize_script('wplc-admin-chat-js', 'wplc_using_cloud', '1');

}




add_action("wplc_hook_push_js_to_front","wplc_cloud_hook_control_push_js_to_front",10);
function wplc_cloud_hook_control_push_js_to_front() {
    wp_localize_script('wplc-user-script', 'wplc_using_cloud', '1');

}




add_action("wplc_hook_chat_history","wplc_cloud_hook_control_chat_history",1);
function wplc_cloud_hook_control_chat_history() {
    if(isset($_POST['wplc-delete-chat-history-ex'])){
        echo "<div class='update-nag'>".__("Are you sure you would like to delete chat history?","wp-livechat")."<form method=\"post\" >
                  <br />
                  <input type=\"submit\" value=\"" . __('Yes', 'wplivechat') . "\" class='button' name=\"wplc-delete-chat-history-ex-confirm\" />
                  <input type=\"button\" value=\"" . __('No', 'wplivechat') . "\" class='button'/>
              </form></div><br /><br />";
    }else if(isset($_POST['wplc-delete-chat-history-ex-confirm'])){
        wplc_cloud_pro_admin_delete_history_ex();
    }

    echo wplc_cloud_pro_admin_display_history_ex();
    remove_action("wplc_hook_chat_history","wplc_hook_control_chat_history");
}

add_action("wplc_hook_chat_missed","wplc_cloud_hook_control_chat_missed",1);
function wplc_cloud_hook_control_chat_missed() {
    if(isset($_POST['wplc-delete-missed-chats-ex'])){
        echo "<div class='update-nag'>".__("Are you sure you would like to delete all missed chats?","wp-livechat")."<form method=\"post\" >
                  <br />
                  <input type=\"submit\" value=\"" . __('Yes', 'wplivechat') . "\" class='button' name=\"wplc-delete-missed-chats-ex-confirm\" />
                  <input type=\"button\" value=\"" . __('No', 'wplivechat') . "\" class='button'/>
              </form></div><br /><br />";
    }else if(isset($_POST['wplc-delete-missed-chats-ex-confirm'])){
        wplc_cloud_pro_admin_delete_missed_chat_ex();
    }
    echo wplc_cloud_admin_display_missed_chats_ex();
    remove_action("wplc_hook_chat_missed","wplc_hook_control_missed_chats");
}

/**
 * Removed this in 1.3.00 as we store the offline messages locally
 */
//add_action("wplc_hook_offline_messages_display","wplc_cloud_hook_control_offline_messages_display",1,3);
//function wplc_cloud_hook_control_offline_messages_display() {
//    echo wplc_cloud_pro_admin_display_offline_messages_ex();
//    remove_action("wplc_hook_offline_messages_display","wplc_hook_control_offline_messages_display");
//}


add_action("wplc_hook_initiate_check","wplc_cloud_hook_control_intiate_check",1,3);
function wplc_cloud_hook_control_intiate_check($action,$cid,$aid) {
    wplc_cloud_change_chat_status_ex(sanitize_text_field($cid), 6, get_option('siteurl'));
    wplc_draw_chat_area($cid);
    remove_action("wplc_hook_initiate_check","wplc_hook_control_intiate_check");

}



/**
 * Display history of chat from the server
 * @param  int   $cid Chat ID
 * @return void
 * @since  1.0.00
 * @author Nick Duncan <nick@codecabin.co.za>
 */

/** TO DO

    UPDATE TO THE NEW METHOD!!
 */
add_action("wplc_hook_history_draw_area","wplc_cloud_hook_control_history_draw_area",1,1);
function wplc_cloud_hook_control_history_draw_area($cid) {
    wplc_draw_chat_area($cid);
    //echo wplc_cloud_pro_draw_chat_area_ex($cid); 
    remove_action("wplc_hook_history_draw_area","wplc_hook_control_history_draw_area");

}

/**
 * Gets the chat history and forces it into the chat box in the admin section.
 *
 * If this is removed, no chat history will show due to the fact that we receive the chat history via JS + first Long Poll loop. The JS is not loaded on history pages.
 * 
 * @return string chat history
 */
//add_filter( "wplc_chat_box_draw_chat_box_inner", "wplc_cloud_filter_control_chat_box_draw_chat_box_inner", 10, 2 );
function wplc_cloud_filter_control_chat_box_draw_chat_box_inner( $chat_history, $cid ) {
    if ( isset( $_GET['action'] ) && $_GET['action'] === "history" ) {
        $data = wplc_cloud_chat_messages_ex($cid,get_option("siteurl"),get_option("wp-live-chat-support-cloud-server_key"));
        if (wplc_cloud_is_json_check($data)) {
            $data = json_decode($data);
            $array =  (array) $data;

            $ret = "";
            foreach ($array as $msg) {
                if ($msg->originates === "1" || $msg->originates === "2") {
                    if (isset($msg->other)) {
                        $other = maybe_unserialize( $msg->other );

                        
                    }
                    $ret .= $msg->msgfrom . " " .$msg->msg;
                } else {
                    $ret .= $msg->msg;
                }
                $ret .= "<br />";
            }
            return $ret;
        } else {
            return $results;
        }
    }
}

/**
 * Test to see if the JSON string is in fact JSON
 * @param  JSON   $string
 * @return bool
 * @author http://stackoverflow.com/questions/6041741/fastest-way-to-check-if-a-string-is-json-in-php
 * @since  1.0.00
 */
function wplc_cloud_is_json_check($string) {
     json_decode($string);
     return (json_last_error() == JSON_ERROR_NONE);
}




/**
 * Intercept the chat message array and replace it with the servers chat message data
 * @param  array   $results default array if anything was actually found in the local DB
 * @param  int     $cid     Chat ID
 * @return array
 * @since  1.0.00
 * @author Nick Duncan <nick@codecabin.co.za>
 */
add_filter("wplc_filter_get_chat_messages","wplc_cloud_filter_control_chat_messages",10,2);
function wplc_cloud_filter_control_chat_messages($results,$cid) {
    $data = wplc_cloud_chat_messages_ex($cid,get_option("siteurl"),get_option("wp-live-chat-support-cloud-server_key"));
    if (wplc_cloud_is_json_check($data)) {
        $data = json_decode($data);
        $array =  (array) $data;
        return $data;
    } else {
        return $results;
    }


}

/**
 * Intercept the chat data array and replace it with the servers chat data
 * @param  array   $results default array if anything was actually found in the local DB
 * @param  int     $cid     Chat ID
 * @return array
 * @since  1.0.00
 * @author Nick Duncan <nick@codecabin.co.za>
 */
add_filter("wplc_filter_get_chat_data","wplc_cloud_filter_control_chat_data",1,2);
function wplc_cloud_filter_control_chat_data($results,$cid) {
    
    remove_filter( "wplc_filter_get_chat_data", "wplc_get_local_chat_data", 10, 2 );
    $data = wplc_cloud_chat_data_ex($cid,get_option("siteurl"),get_option("wp-live-chat-support-cloud-server_key"));
    if (wplc_cloud_is_json_check($data)) {
        $data = json_decode($data);
        $array =  (array) $data;
        return $data;
    } else {
        return $results;
    }


}

/**
 * Intercept the chat data array and replace it with the servers chat data
 * @param  array   $results default array if anything was actually found in the local DB
 * @param  int     $cid     Chat ID
 * @return array
 * @since  1.0.00
 * @author Nick Duncan <nick@codecabin.co.za>
 */
add_filter("wplc_filter_chat_area_data","wplc_cloud_filter_control_chat_area_data",10,2);
function wplc_cloud_filter_control_chat_area_data($results,$cid) {
    $data = wplc_cloud_chat_data_ex($cid,get_option("siteurl"),get_option("wp-live-chat-support-cloud-server_key"));
    if (wplc_cloud_is_json_check($data)) {
        $data = json_decode($data);
        $array =  (array) $data;
        return $data;
    } else {
        return $results;
    }


}


/**
 * Hook to change the status on the server
 * @param  array  $get_data $_GET array
 * @return void
 * @since  1.0.00
 * @author Nick Duncan <nick@codecabin.co.za>
 */
add_action("wplc_hook_change_status_on_answer","wplc_cloud_hook_control_change_status_on_answer",1,2);
function wplc_cloud_hook_control_change_status_on_answer($get_data, $chat_data = false) {
    remove_action("wplc_hook_change_status_on_answer","wplc_hook_control_change_status_on_answer");

    $check = wplc_cloud_change_chat_status_ex(sanitize_text_field($get_data['cid']), 3, get_option('siteurl'));
    if ($check == "answered by other agent") {
        /* This chat is already being handled by another agent.. do not load anything */
        die("<h2>This chat has already been answered. Please close the chat window</h2>");
    } else {
        $user_ID = get_current_user_id();
        wplc_record_chat_notification("joined",$get_data['cid'],array("aid"=>$user_ID));
    }

}


/**
 * Hook to view the rating from the server
 * @param  int     $cid Chat ID
 * @param  int     $aid Agent ID
 * @return void
 * @since  1.0.00
 * @author Nick Duncan <nick@codecabin.co.za>
 */
add_filter("wplc_rating_data_filter","wplc_cloud_filter_control_get_rating_data",1,3);
function wplc_cloud_filter_control_get_rating_data($msg,$cid,$name) {
    remove_filter("wplc_rating_data_filter","wplc_filter_control_get_rating_data");
    return nifty_get_rating_data_ex($cid,$name);
}

/**
 * Hook to change the agent ID on the server
 * @param  int     $cid Chat ID
 * @param  int     $aid Agent ID
 * @return void
 * @since  1.0.00
 * @author Nick Duncan <nick@codecabin.co.za>
 */
add_action("wplc_hook_update_agent_id","wplc_cloud_hook_control_update_agent_id",1,2);
function wplc_cloud_hook_control_update_agent_id($cid,$aid) {
    wplc_cloud_ma_update_agent_id_ex(sanitize_text_field($cid), sanitize_text_field($aid));
    remove_action("wplc_hook_update_agent_id","wplc_ma_hook_control_update_agent_id");
}

add_action( 'wplc_hook_accept_chat_url' , 'wplc_cloud_hook_control_accept_chat_url', 1, 2);
remove_action( 'wplc_hook_accept_chat_url' , 'wplc_ma_hook_control_accept_chat_url', 10, 2); /* remove the older Pro hook as this was moved now to the basic version in 7.1.00 */
remove_action( 'wplc_hook_accept_chat_url' , 'wplc_b_hook_control_accept_chat_url', 5, 2);/* remove the basic hook as this was moved now to the basic version in 7.1.00 */
function wplc_cloud_hook_control_accept_chat_url($get_data, $chat_data = false) {
    if (!isset($get_data['agent_id'])) {
        /* free version */
        wplc_cloud_ma_update_agent_id_ex(sanitize_text_field($get_data['cid']), get_current_user_id());
    } else {
        wplc_cloud_ma_update_agent_id_ex(sanitize_text_field($get_data['cid']), sanitize_text_field($get_data['agent_id']));    
    }
    
}


/**
 * Hook to check if another agent answered the chat already
 * @param  int     $cid Chat ID
 * @param  int     $aid Agent ID
 * @return bool
 * @since  1.0.00
 * @author Nick Duncan <nick@codecabin.co.za>
 */
add_action("wplc_hook_ma_check_if_answered_by_another_agent","wplc_cloud_hook_check_if_answered_by_another_agent",1,2);
function wplc_cloud_hook_check_if_answered_by_another_agent($cid,$aid) {
    $answered_agent = wplc_cloud_ma_check_if_answered_by_another_agent_ex($cid, $aid);
    if($answered_agent == "true") {
        remove_action("wplc_hook_ma_check_if_answered_by_another_agent","wplc_hook_control_ma_check_if_answered_by_another_agent");
        return true;
    } else {
        remove_action("wplc_hook_ma_check_if_answered_by_another_agent","wplc_hook_control_ma_check_if_answered_by_another_agent");
        return false;
    }
}


/**
* Manipulate the admin extra data array
* @since        1.0.0
* @param       
* @return       void
* @author       Nick Duncan (nick@codecabin.co.za) 
*/
add_filter("wplc_filter_admin_javascript","wplc_cloud_filter_control_admin_javascript");
function wplc_cloud_filter_control_admin_javascript($data_array) {
    $domain = get_option('siteurl');
    $api_key = get_option('wp-live-chat-support-cloud-server_key');

    $array['domain'] = $domain;
    $array['api_key'] = $api_key;
    $check = false;
    $check = apply_filters("wplc_ic_filter_check_plugin", $check );
    if ($check) {
        $array['init'] = $check;
    }
    return $array;

}


add_filter( "wplc_start_chat_user_form_after_filter", "wplc_start_chat_user_form_after_filter_remove_departments_cloud", 2, 1 );
/**
 * Removes the "departments" drop down from the user chat window. This is not compatible with the PHP Cloud server but can be used on the Node server.
 *
 * @return void
 */
function wplc_start_chat_user_form_after_filter_remove_departments_cloud( $chat_data ) {
    remove_filter( "wplc_start_chat_user_form_after_filter", "wplc_allow_department_selection_user_form", 10, 1 );
}


add_filter( "wplc_after_chat_visitor_count_hook", "wplc_admin_cloud_remove_departments_chat_area_before_end_chat_button", 2, 1 );
/**
 * Removes the "departments" drop down from the chat dashboard. This is not compatible with the PHP Cloud server but can be used on the Node server.
 *
 * @return void
 */
function wplc_admin_cloud_remove_departments_chat_area_before_end_chat_button( $chat_data ) {
    remove_filter( "wplc_after_chat_visitor_count_hook", "wplc_user_department_label" );
}


add_filter( "wplc_admin_chat_area_before_end_chat_button", "wplc_admin_cloud_remove_transfer_button_chat_area_before_end_chat_button", 2, 1 );
/**
 * Removes the "Transfer" button from the agent chat window. This is not compatible with the PHP Cloud server but can be used on the Node server.
 *
 * @return void
 */
function wplc_admin_cloud_remove_transfer_button_chat_area_before_end_chat_button( $chat_data ) {
    remove_filter( "wplc_admin_chat_area_before_end_chat_button", "wplc_pro_admin_transfer_tools", 15, 1 );
}



/**
 * Manipulate the extra data array
 * @param  array $array Extra data array
 * @return array
 * @since  1.0.00
 * @author Nick Duncan <nick@codecabin.co.za>
 */
add_filter("wplc_filter_front_js_extra_data","wplc_cloud_filter_control_front_js_extra_data",10,1);
function wplc_cloud_filter_control_front_js_extra_data($array) {

    $domain = get_option('siteurl');
    $api_key = get_option('wp-live-chat-support-cloud-server_key');

    $wplc_settings = get_option("WPLC_SETTINGS");
    if ($wplc_settings['wplc_record_ip_address'] == "1") {
        $array['recip'] = "1";
    }
    

    $array['domain'] = $domain;
    $array['api_key'] = $api_key;
    return $array;

}


add_filter("wplc_filter_ajax_url","wplc_cloud_filter_control_ajax_url",10,1);
function wplc_cloud_filter_control_ajax_url($ajax_url) {
    $ajax_url = 'https://ccplugins.co/wplc-api/v4/ajax-pro.php';
    return $ajax_url;
}


/**
 * Add to the settings page
 * @return void
 * @since  1.0.00
 * @author Nick Duncan <nick@codecabin.co.za>
 */
add_action("wplc_hook_settings_page_more_tabs","wplc_cloud_hook_control_settings_page_more_tabs");
function wplc_cloud_hook_control_settings_page_more_tabs() {
    $wplc_cloud_data = get_option("WPLC_CLOUD_SETTINGS");
  ?>
 <div id="tabs-11">            
    <h3><?php _e("Cloud Server", "wplivechat") ?></h3>
    <table class='form-table' width='700'>
        <tr>
            <td width='100%' valign='top'><?php _e("You are currently using our <strong>cloud server</strong> to handle your chat requests and live chat sessions.<br /><br />To disable this, please deactivate the WP Live Chat Support - Cloud Server plugin.", "wplivechat") ?></td> 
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

add_filter("wplc_filter_setting_tabs","wplc_cloud_filter_control_setting_tabs");
function wplc_cloud_filter_control_setting_tabs($tab_array) {
    $tab_array[11] = array(
      "href" => "#tabs-11",
      "icon" => 'fa fa-cloud',
      "label" => __("Cloud Server","wplivechat")
    );
    return $tab_array;
}


/**
* Check if this is the first time the user has run the plugin. If yes, set the default settings
* @since        1.0.0
* @return       void
* @author       Nick Duncan <nick@codecabin.co.za>
*/
add_action("init","wplc_cloud_first_run_check");
function wplc_cloud_first_run_check() {
    if (!get_option("WPLC_CLOUD_FIRST_RUN")) {
        /* set the default settings */
        $wplc_cloud_data['wplc_enable_cloud'] = 1;

        update_option('WPLC_CLOUD_SETTINGS', $wplc_cloud_data);
        update_option("WPLC_CLOUD_FIRST_RUN",true);
    }

}


/**
* Latch onto the default POST handling when saving live chat settings
* @since        1.0.0
* @param       
* @return       void
*/
add_action('wplc_hook_admin_settings_save','wplc_cloud_save_settings');
function wplc_cloud_save_settings() {
    if (isset($_POST['wplc_save_settings'])) {

        /* not currently being used */
        if (isset($_POST['wplc_enable_cloud'])) { $wplc_cloud_data['wplc_enable_cloud'] = esc_attr($_POST['wplc_enable_cloud']); } else { $wplc_cloud_data['wplc_enable_cloud'] = 0; }
                
        update_option('WPLC_CLOUD_SETTINGS', $wplc_cloud_data);

    }
}

add_action("wplc_api_route_hook", "wplc_api_node_routes_cloud", 1);
/**
 * Add a REST API routes for the node server
 *
 * @return void
*/
function wplc_api_node_routes_cloud(){
    remove_action( 'wplc_api_route_hook' , 'wplc_api_node_routes');
    register_rest_route('wp_live_chat_support/v1','/async_storage', array(
                        'methods' => 'POST',
                        'callback' => 'wplc_node_async_storage_rest_cloud_push'
    ));
}





/**
 * Handles Async storage REST to the PHP CLOUD -> Params are processed within the request
 * Required POST variables:
 * - Chat ID
 * - Security Key
 * - Message (JSON encoded array)
 * - Action 
 *
 * @param WP_REST_Request $request Request Data
 * @return void
*/
function wplc_node_async_storage_rest_cloud_push(WP_REST_Request $request){
    $return_array = array();
    $return_array['request_status'] = false; //Default to be returned if something goes wrong
    if(isset($request)){
        if(isset($request['security'])){
            $stored_token = get_option("wplc_node_server_secret_token");
            $check = $_POST['server_token'] == $stored_token ? true : false;
            if ($check) {
                if(isset($request['chat_id'])){
                    if(isset($request['messages'])){
                        if(isset($request['relay_action'])){
                            $chat_id = sanitize_text_field($request['chat_id']);
                            $message_data = json_decode($request['messages']);
                            $action = $request['relay_action'];
                            if($message_data !== NULL){
                                if($action == "wplc_user_send_msg"){
                                    foreach ($message_data as $message) {
                                        $message = sanitize_text_field($message);
                                        wplc_cloud_async_send_msg_ex($chat_id, get_option('siteurl'), get_option('wp-live-chat-support-cloud-server_key'), $message, "1");
                                    }
                                    $return_array['request_status'] = true;
                                    $return_array['request_information'] = __("Success", "wplivechat");
                                } else if ($action == "wplc_admin_send_msg"){
                                    foreach ($message_data as $message) {
                                        $message = sanitize_text_field($message);
                                        wplc_cloud_async_send_msg_ex($chat_id, get_option('siteurl'), get_option('wp-live-chat-support-cloud-server_key'), $message, "2");
                                    }

                                    $return_array['request_status'] = true;
                                    $return_array['request_information'] = __("Success", "wplivechat");
                                }
                            } else {
                                $return_array['request_information'] = __("Message data is corrupt", "wplivechat");
                            }
                        } else {
                            $return_array['request_information'] = __("Action not set", "wplivechat");
                        }
                    } else {
                        $return_array['request_information'] = __("Message data array not set", "wplivechat");
                    }
                } else {
                    $return_array['request_information'] = __("Chat ID is not set", "wplivechat");
                }
            }
        } else {
            $return_array['request_information'] = __("No security nonce found", "wplivechat");
        }
    }

    return $return_array;
          
}




/**
 * Let the basic know that we are using a premium add-on
 * @param  int $count
 * @return int
 */
add_filter("wplc_filter_menu_api","wplc_cloud_filter_control_menu_api",1,1);
function wplc_cloud_filter_control_menu_api($count) {
    $count++;
    return $count;
}


